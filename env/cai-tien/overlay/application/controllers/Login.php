<?php defined('BASEPATH') or exit('No direct script access allowed');

class Login extends EA_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->library('accounts');
        $this->load->library('ldap_client');
        $this->load->helper('string');
    }

    public function index(): void
    {
        $user_id = session('user_id');
        if ($user_id) {
            redirect('calendar');
            return;
        }

        $dest_url = session('dest_url');
        if (!$dest_url) {
            $dest_url = site_url('calendar');
        }

        $company_name = setting('company_name');
        $require_captcha = (bool) setting('require_captcha');
        $altcha_enabled = setting('altcha_enabled') === '1';

        html_vars([
            'page_title' => lang('login'),
            'base_url' => config('base_url'),
            'dest_url' => $dest_url,
            'company_name' => $company_name,
            'require_captcha' => $require_captcha,
            'altcha_enabled' => $altcha_enabled,
        ]);

        script_vars([
            'dest_url' => $dest_url,
            'require_captcha' => $require_captcha,
            'altcha_enabled' => $altcha_enabled,
        ]);

        $this->load->view('pages/login');
    }

    public function validate(): void
    {
        try {
            method('post');

            $username = trim((string) request('username', ''));
            $password = (string) request('password', '');
            $ip = $this->input->ip_address();

            // [GP5 - BUG-01] Kiểm tra dữ liệu trống trả thông báo rõ ràng cùng định dạng JSON, không ném HTTP 400 hộp thoại chung.
            if ($username === '' || $password === '') {
                json_response([
                    'success' => false,
                    'message' => lang('fields_are_required'),
                ]);
                return;
            }

            // [GP3 - BUG-08 & GP5 - BUG-02] Kiểm tra khóa tạm theo cả tài khoản lẫn IP, nêu rõ thời gian chờ và không gia hạn cửa sổ khóa.
            $limit = $this->accounts->check_auth_rate_limit($ip, $username);
            if (!$limit['allowed']) {
                $sec = (int) $limit['retry_after'];
                $min = (int) ceil($sec / 60);
                json_response(
                    [
                        'success' => false,
                        'retry_after' => $sec,
                        'message' => "Tài khoản hoặc địa chỉ IP tạm khóa do đăng nhập sai quá 5 lần. Vui lòng thử lại sau {$min} phút ({$sec} giây).",
                    ],
                    429
                );
                return;
            }

            $require_captcha = (bool) setting('require_captcha');
            if ($require_captcha) {
                $altcha_enabled = setting('altcha_enabled') === '1';
                if ($altcha_enabled) {
                    $altcha_payload = request('altcha_payload');
                    $this->load->library('altcha_client');
                    if (!$this->altcha_client->verify($altcha_payload)) {
                        json_response(['success' => false, 'altcha_verification' => false]);
                        return;
                    }
                } else {
                    $captcha = (string) request('captcha', '');
                    $captcha_phrase = session('captcha_phrase');
                    $this->session->unset_userdata('captcha_phrase');
                    if (empty($captcha_phrase) || empty($captcha) || strtoupper($captcha_phrase) !== strtoupper($captcha)) {
                        json_response(['success' => false, 'captcha_verification' => false]);
                        return;
                    }
                }
            }

            // [GP5 - BUG-01] Sai định dạng tên đăng nhập hoặc độ dài mật khẩu trả thông báo đồng nhất với sai thông tin đăng nhập.
            if (!preg_match('/^[a-zA-Z0-9_@.\-]+$/', $username) || strlen($username) > 255 || strlen($password) > MAX_PASSWORD_LENGTH) {
                $this->accounts->record_failed_auth($ip, $username);
                json_response([
                    'success' => false,
                    'message' => lang('invalid_credentials_provided'),
                ]);
                return;
            }

            $user_data = $this->accounts->check_login($username, $password);
            if (empty($user_data)) {
                $user_data = $this->ldap_client->check_login($username, $password);
            }

            if (empty($user_data)) {
                $this->accounts->record_failed_auth($ip, $username);
                usleep(random_int(100000, 200000));
                json_response([
                    'success' => false,
                    'message' => lang('invalid_credentials_provided'),
                ]);
                return;
            }

            $this->accounts->clear_auth_rate_limit($ip, $username);
            $this->session->sess_regenerate(true);
            session($user_data);

            json_response(['success' => true]);
        } catch (Throwable $e) {
            json_exception($e);
        }
    }
}
