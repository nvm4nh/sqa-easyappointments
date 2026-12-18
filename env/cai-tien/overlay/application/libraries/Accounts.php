<?php defined('BASEPATH') or exit('No direct script access allowed');

/* ----------------------------------------------------------------------------
 * Easy!Appointments - Online Appointment Scheduler
 *
 * @package     EasyAppointments
 * @author      A.Tselegidis <alextselegidis@gmail.com>
 * @copyright   Copyright (c) Alex Tselegidis
 * @license     https://opensource.org/licenses/GPL-3.0 - GPLv3
 * @link        https://easyappointments.org
 * @since       v1.5.0
 * ---------------------------------------------------------------------------- */

/**
 * Accounts library.
 *
 * Handles account related functionality.
 *
 * @package Libraries
 */
class Accounts
{
    /**
     * @var EA_Controller|CI_Controller
     */
    protected EA_Controller|CI_Controller $CI;

    /**
     * Accounts constructor.
     */
    public function __construct()
    {
        $this->CI = &get_instance();

        $this->CI->load->model('users_model');
        $this->CI->load->model('roles_model');

        $this->CI->load->library('timezones');

        $this->ensure_is_active_column();
    }

    /**
     * [GP3 - BUG-03] Đảm bảo bảng user_settings có cột trạng thái kích hoạt tài khoản is_active.
     */
    public function ensure_is_active_column(): void
    {
        try {
            if ($this->CI->db->table_exists('user_settings') && !$this->CI->db->field_exists('is_active', 'user_settings')) {
                $prefix = $this->CI->db->dbprefix('user_settings');
                $this->CI->db->query("ALTER TABLE {$prefix} ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1");
            }
        } catch (Throwable $e) {
            log_message('error', 'Could not ensure is_active column: ' . $e->getMessage());
        }
    }

    /**
     * [GP3 - BUG-08, BUG-09 & GP5 - BUG-02] Kiểm tra khóa tạm theo CẢ IP lẫn tài khoản, không gia hạn khi đang khóa.
     */
    public function check_auth_rate_limit(string $ip, ?string $username = null): array
    {
        $this->CI->load->driver('cache', ['adapter' => 'file']);
        $now = time();
        $keys = ['login_attempts_ip_' . md5($ip)];
        if (!empty($username)) {
            $keys[] = 'login_attempts_user_' . md5(strtolower(trim($username)));
        }
        $max_retry = 0;
        foreach ($keys as $k) {
            $data = $this->CI->cache->get($k);
            if (is_array($data) && !empty($data['locked_until']) && $data['locked_until'] > $now) {
                $max_retry = max($max_retry, (int) ($data['locked_until'] - $now));
            }
        }
        if ($max_retry > 0) {
            return ['allowed' => false, 'retry_after' => $max_retry];
        }
        return ['allowed' => true, 'retry_after' => 0];
    }

    public function record_failed_auth(string $ip, ?string $username = null): void
    {
        $this->CI->load->driver('cache', ['adapter' => 'file']);
        $now = time();
        $window = defined('LOGIN_RATE_LIMIT_WINDOW') ? LOGIN_RATE_LIMIT_WINDOW : 300;
        $max_attempts = defined('LOGIN_RATE_LIMIT_ATTEMPTS') ? LOGIN_RATE_LIMIT_ATTEMPTS : 5;
        $keys = ['login_attempts_ip_' . md5($ip)];
        if (!empty($username)) {
            $keys[] = 'login_attempts_user_' . md5(strtolower(trim($username)));
        }
        foreach ($keys as $k) {
            $data = $this->CI->cache->get($k);
            if (!is_array($data) || (!empty($data['expires_at']) && $data['expires_at'] <= $now)) {
                $data = ['count' => 0, 'locked_until' => 0, 'expires_at' => $now + $window];
            }
            if (!empty($data['locked_until']) && $data['locked_until'] > $now) {
                continue; // Không gia hạn thêm khi đang bị khóa (sửa BUG-02 / SA-02)
            }
            $data['count'] = (int) ($data['count'] ?? 0) + 1;
            if ($data['count'] >= $max_attempts) {
                $data['locked_until'] = $now + $window;
                $data['expires_at'] = $now + $window;
            }
            $ttl = max(1, (int) ($data['expires_at'] - $now));
            $this->CI->cache->save($k, $data, $ttl);
        }
    }

    public function clear_auth_rate_limit(string $ip, ?string $username = null): void
    {
        $this->CI->load->driver('cache', ['adapter' => 'file']);
        $this->CI->cache->delete('login_attempts_ip_' . md5($ip));
        if (!empty($username)) {
            $this->CI->cache->delete('login_attempts_user_' . md5(strtolower(trim($username))));
        }
    }

    /**
     * Authenticate the provided credentials.
     *
     * @param string $username Username.
     * @param string $password Password (non-hashed).
     *
     * @return array|null Returns an associative array with the PHP session data or NULL on failure.
     * @throws Exception
     */
    public function check_login(string $username, string $password): ?array
    {
        $user_settings = $this->CI->db
            ->get_where('user_settings', [
                'username' => $username,
            ])
            ->row_array();

        if (empty($user_settings)) {
            return null;
        }

        if (isset($user_settings['is_active']) && (int) $user_settings['is_active'] === 0) {
            return null;
        }

        $salt = $user_settings['salt'] ?? '';
        $stored_hash = $user_settings['password'] ?? '';

        // Use the new verify_password function for secure comparison
        if (!verify_password($salt, $password, $stored_hash)) {
            return null;
        }

        // Rehash password if using legacy algorithm (upgrade to bcrypt)
        if (password_needs_rehash_check($stored_hash)) {
            $new_hash = hash_password($salt, $password);
            $this->CI->db->update(
                'user_settings',
                ['password' => $new_hash],
                ['id_users' => $user_settings['id_users']],
            );
        }

        $user = $this->CI->users_model->find($user_settings['id_users']);

        $role = $this->CI->roles_model->find($user['id_roles']);

        $default_timezone = $this->CI->timezones->get_default_timezone();

        return [
            'user_id' => $user['id'],
            'user_email' => $user['email'],
            'username' => $username,
            'timezone' => !empty($user['timezone']) ? $user['timezone'] : $default_timezone,
            'language' => !empty($user['language']) ? $user['language'] : Config::LANGUAGE,
            'role_slug' => $role['slug'],
        ];
    }

    /**
     * Get the user's salt value.
     *
     * @param string $username Username.
     *
     * @return string Returns the salt value.
     */
    public function get_salt_by_username(string $username): string
    {
        $user_settings = $this->CI->db->get_where('user_settings', ['username' => $username])->row_array();

        return $user_settings['salt'] ?? '';
    }

    /**
     * Get the user full name.
     *
     * @param int $user_id User ID.
     *
     * @return string Returns the user full name.
     */
    public function get_user_display_name(int $user_id): string
    {
        $user = $this->CI->users_model->find($user_id);

        return $user['first_name'] . ' ' . $user['last_name'];
    }

    /**
     * Regenerate the password of the user that matches the provided username and email.
     *
     * @param string $username Username.
     * @param string $email Email.
     *
     * @return string Returns the new password on success or FALSE on failure.
     *
     * @throws Exception
     */
    public function regenerate_password(string $username, string $email): string
    {
        $query = $this->CI->db
            ->select('users.id')
            ->from('users')
            ->join('user_settings', 'user_settings.id_users = users.id', 'inner')
            ->where('users.email', $email)
            ->where('user_settings.username', $username)
            ->get();

        if (!$query->num_rows()) {
            throw new RuntimeException('The user was not found in the database with the provided info.');
        }

        $user = $query->row_array();

        // Generate a new password for the user.
        $new_password = random_string('alnum', 12);

        $salt = $this->get_salt_by_username($username);

        $hash_password = hash_password($salt, $new_password);

        $this->CI->users_model->set_setting($user['id'], 'password', $hash_password);

        return $new_password;
    }

    /**
     * Check if a user account exists or not.
     *
     * @param int $user_id
     *
     * @return bool
     */
    public function does_account_exist(int $user_id): bool
    {
        return $this->CI->users_model
            ->query()
            ->where(['id' => $user_id])
            ->get()
            ->num_rows() > 0;
    }

    /**
     * Get a user record based on the provided username value
     *
     * @param string $username
     *
     * @return array|null
     */
    public function get_user_by_username(string $username): ?array
    {
        $user_settings = $this->CI->db->get_where('user_settings', ['username' => $username])->row_array();

        if (!$user_settings) {
            return null;
        }

        $user_id = $user_settings['id_users'];

        return $this->CI->users_model->find($user_id);
    }

    /**
     * Generate a password reset token for the user that matches the provided username and email.
     *
     * @param string $username Username.
     * @param string $email Email.
     *
     * @return array Returns an array with 'token' and 'email' on success.
     *
     * @throws RuntimeException If the user was not found.
     */
    public function generate_reset_token(string $username, string $email): array
    {
        $query = $this->CI->db
            ->select('users.id, users.email')
            ->from('users')
            ->join('user_settings', 'user_settings.id_users = users.id', 'inner')
            ->where('users.email', $email)
            ->where('user_settings.username', $username)
            ->get();

        if (!$query->num_rows()) {
            throw new RuntimeException('The user was not found in the database with the provided info.');
        }

        $user = $query->row_array();

        // Generate a secure random token
        $token = bin2hex(random_bytes(32));

        // Hash the token for storage (we store the hash, send the plain token)
        $token_hash = hash('sha256', $token);

        // Set expiration to 1 hour from now
        $expires = date('Y-m-d H:i:s', strtotime('+1 hour'));

        // Store the hashed token and expiration
        $this->CI->db->update(
            'user_settings',
            [
                'password_reset_token' => $token_hash,
                'password_reset_expires' => $expires,
            ],
            ['id_users' => $user['id']],
        );

        return [
            'token' => $token,
            'email' => $user['email'],
        ];
    }

    /**
     * Validate a password reset token.
     *
     * @param string $token The plain text token to validate.
     *
     * @return array|null Returns user data if valid, null otherwise.
     */
    public function validate_reset_token(string $token): ?array
    {
        $token_hash = hash('sha256', $token);

        $query = $this->CI->db
            ->select('users.id, users.email, users.first_name, users.last_name, user_settings.username')
            ->from('users')
            ->join('user_settings', 'user_settings.id_users = users.id', 'inner')
            ->where('user_settings.password_reset_token', $token_hash)
            ->where('user_settings.password_reset_expires >', date('Y-m-d H:i:s'))
            ->get();

        if (!$query->num_rows()) {
            return null;
        }

        return $query->row_array();
    }

    /**
     * Reset the password using a valid token.
     *
     * @param string $token The plain text token.
     * @param string $new_password The new password.
     *
     * @return bool Returns true on success.
     *
     * @throws RuntimeException If the token is invalid or expired.
     */
    public function reset_password_with_token(string $token, string $new_password): bool
    {
        $user = $this->validate_reset_token($token);

        if (!$user) {
            throw new RuntimeException('Invalid or expired password reset token.');
        }

        $salt = $this->get_salt_by_username($user['username']);

        $hash_password = hash_password($salt, $new_password);

        // Update the password and clear the reset token
        $this->CI->db->update(
            'user_settings',
            [
                'password' => $hash_password,
                'password_reset_token' => null,
                'password_reset_expires' => null,
            ],
            ['id_users' => $user['id']],
        );
        return true;
    }
}
