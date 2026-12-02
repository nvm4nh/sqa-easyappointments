<?php
/**
 * Nhập bộ dữ liệu kiểm thử chung (Kế hoạch QA/QC, mục 5) vào Easy!Appointments qua REST API.
 *
 * Chạy (sau khi đã cài đặt ở http://localhost:8888 và tạo tài khoản admin):
 *   Windows:  env\seed.bat
 *   Hoặc:     docker compose exec app php /seed/seed-data.php <admin_username> <admin_password>
 *
 * Script chạy lại nhiều lần được: bản ghi đã có (theo tên, username hoặc email) thì bỏ qua.
 * Script xoá 3 bản ghi mẫu do trình cài đặt tạo (dịch vụ "Service", bác sĩ "janedoe",
 * bệnh nhân "james@example.org") để chúng không làm sai kết quả kiểm thử.
 */

declare(strict_types=1);

$user = $argv[1] ?? getenv('EA_ADMIN_USER') ?: '';
$pass = $argv[2] ?? getenv('EA_ADMIN_PASS') ?: '';
$base = rtrim(getenv('EA_API_URL') ?: 'http://localhost/index.php/api/v1', '/');

if ($user === '' || $pass === '') {
    fwrite(STDERR, "Cach dung: php seed-data.php <admin_username> <admin_password>\n");
    exit(2);
}

const TZ = 'Asia/Ho_Chi_Minh';
const PROVIDER_PASSWORD = 'Bacsi@123';
const SECRETARY_PASSWORD = 'Letan@123';

function api(string $method, string $path, ?array $body = null): array
{
    global $base, $user, $pass;

    $ch = curl_init($base . $path);
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_USERPWD => $user . ':' . $pass,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Accept: application/json'],
        CURLOPT_TIMEOUT => 30,
    ]);

    if ($body !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_UNICODE));
    }

    $raw = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);

    if ($raw === false) {
        throw new RuntimeException("Khong goi duoc API $method $path: $error");
    }

    if ($code === 401) {
        throw new RuntimeException('Sai tai khoan admin (HTTP 401).');
    }

    if ($code >= 400) {
        throw new RuntimeException("API $method $path tra ve HTTP $code: $raw");
    }

    $data = json_decode((string) $raw, true);

    return is_array($data) ? $data : [];
}

function all(string $resource): array
{
    return api('GET', "/$resource?length=500");
}

function find_by(array $rows, string $key, string $value): ?array
{
    foreach ($rows as $row) {
        if (isset($row[$key]) && mb_strtolower((string) $row[$key]) === mb_strtolower($value)) {
            return $row;
        }
    }

    return null;
}

function provider_username(array $provider): string
{
    return (string) ($provider['settings']['username'] ?? '');
}

function day(?string $start, ?string $end, array $breaks = []): ?array
{
    if ($start === null) {
        return null;
    }

    return ['start' => $start, 'end' => $end, 'breaks' => $breaks];
}

function say(string $line): void
{
    echo $line . PHP_EOL;
}

try {
    say('== Cai dat chung ==');
    api('PUT', '/settings/company_name', ['value' => 'Phong kham Da khoa QA']);
    api('PUT', '/settings/default_timezone', ['value' => TZ]);
    say('company_name, default_timezone = ' . TZ);

    say('== Xoa du lieu mau cua trinh cai dat ==');
    $providers = all('providers');
    if ($demo = (function () use ($providers) {
        foreach ($providers as $p) {
            if (provider_username($p) === 'janedoe') {
                return $p;
            }
        }
        return null;
    })()) {
        api('DELETE', '/providers/' . $demo['id']);
        say('Da xoa bac si mau janedoe');
    }
    if ($demo = find_by(all('customers'), 'email', 'james@example.org')) {
        api('DELETE', '/customers/' . $demo['id']);
        say('Da xoa benh nhan mau james@example.org');
    }
    if ($demo = find_by(all('services'), 'name', 'Service')) {
        api('DELETE', '/services/' . $demo['id']);
        say('Da xoa dich vu mau "Service"');
    }

    say('== Chuyen khoa ==');
    $categoryIds = [];
    $categories = all('service_categories');
    foreach (['Nội tổng quát' => 'Khám và tư vấn bệnh nội khoa', 'Nhi khoa' => 'Khám cho trẻ em'] as $name => $desc) {
        $row = find_by($categories, 'name', $name) ?? api('POST', '/service_categories', ['name' => $name, 'description' => $desc]);
        $categoryIds[$name] = $row['id'];
        say("$name (id {$row['id']})");
    }

    say('== Loai kham ==');
    $serviceIds = [];
    $services = all('services');
    $serviceData = [
        ['Khám tổng quát', 30, 200000, 1, 'Nội tổng quát'],
        ['Tái khám', 15, 100000, 1, 'Nội tổng quát'],
        ['Khám nhi', 20, 150000, 1, 'Nhi khoa'],
        ['Tư vấn dinh dưỡng nhóm', 60, 100000, 5, 'Nhi khoa'],
    ];
    foreach ($serviceData as [$name, $duration, $price, $attendants, $category]) {
        $row = find_by($services, 'name', $name) ?? api('POST', '/services', [
            'name' => $name,
            'duration' => $duration,
            'price' => $price,
            'currency' => 'VND',
            'slotInterval' => 15,
            'attendantsNumber' => $attendants,
            'availabilitiesType' => 'flexible',
            'isPrivate' => false,
            'serviceCategoryId' => $categoryIds[$category],
        ]);
        $serviceIds[$name] = $row['id'];
        say("$name: $duration phut, $price VND, toi da $attendants nguoi (id {$row['id']})");
    }

    say('== Bac si ==');
    $lunch = [['start' => '12:00', 'end' => '13:00']];
    $planAn = [
        'monday' => day('08:00', '17:00', $lunch),
        'tuesday' => day('08:00', '17:00', $lunch),
        'wednesday' => day('08:00', '17:00', $lunch),
        'thursday' => day('08:00', '17:00', $lunch),
        'friday' => day('08:00', '17:00', $lunch),
        'saturday' => null,
        'sunday' => null,
    ];
    $planBinh = [
        'monday' => day('08:00', '12:00'),
        'tuesday' => day('08:00', '12:00'),
        'wednesday' => day('08:00', '12:00'),
        'thursday' => day('08:00', '12:00'),
        'friday' => day('08:00', '12:00'),
        'saturday' => day('08:00', '12:00'),
        'sunday' => null,
    ];
    $providerData = [
        ['bs.an', 'Nguyễn Văn', 'An', 'bs.an@test.local', '0901000001', ['Khám tổng quát', 'Tái khám'], $planAn],
        ['bs.binh', 'Lê Thị', 'Bình', 'bs.binh@test.local', '0901000002', ['Khám nhi', 'Tư vấn dinh dưỡng nhóm'], $planBinh],
    ];
    $providerIds = [];
    $providers = all('providers');
    foreach ($providerData as [$username, $last, $first, $email, $phone, $svc, $plan]) {
        $existing = null;
        foreach ($providers as $p) {
            if (provider_username($p) === $username) {
                $existing = $p;
            }
        }
        $row = $existing ?? api('POST', '/providers', [
            'firstName' => $first,
            'lastName' => $last,
            'email' => $email,
            'phone' => $phone,
            'timezone' => TZ,
            'language' => 'english',
            'services' => array_map(fn($s) => $serviceIds[$s], $svc),
            'settings' => [
                'username' => $username,
                'password' => PROVIDER_PASSWORD,
                'notifications' => true,
                'calendarView' => 'default',
                'workingPlan' => $plan,
                'workingPlanExceptions' => new stdClass(),
            ],
        ]);
        $providerIds[$username] = $row['id'];
        say("BS. $last $first ($username, id {$row['id']})");
    }

    say('== Le tan ==');
    $secretaries = all('secretaries');
    $existing = null;
    foreach ($secretaries as $s) {
        if (($s['settings']['username'] ?? '') === 'letan.ha') {
            $existing = $s;
        }
    }
    $row = $existing ?? api('POST', '/secretaries', [
        'firstName' => 'Hà',
        'lastName' => 'Lễ tân',
        'email' => 'letan.ha@test.local',
        'phone' => '0901000009',
        'timezone' => TZ,
        'language' => 'english',
        'providers' => [$providerIds['bs.an']],
        'settings' => [
            'username' => 'letan.ha',
            'password' => SECRETARY_PASSWORD,
            'notifications' => true,
            'calendarView' => 'default',
        ],
    ]);
    say("Le tan Ha (letan.ha, id {$row['id']}), quan ly lich BS. An");

    say('== Benh nhan ==');
    $customers = all('customers');
    foreach ([['Một', '0900000001', 'bn1@test.local'], ['Hai', '0900000002', 'bn2@test.local'], ['Ba', '0900000003', 'bn3@test.local']] as [$first, $phone, $email]) {
        $row = find_by($customers, 'email', $email) ?? api('POST', '/customers', [
            'firstName' => $first,
            'lastName' => 'Bệnh nhân',
            'email' => $email,
            'phone' => $phone,
            'timezone' => TZ,
            'language' => 'english',
        ]);
        say("Bệnh nhân $first ($email, id {$row['id']})");
    }

    say('');
    say('XONG. Tai khoan: bs.an / bs.binh mat khau ' . PROVIDER_PASSWORD . '; letan.ha mat khau ' . SECRETARY_PASSWORD);
} catch (Throwable $e) {
    fwrite(STDERR, 'LOI: ' . $e->getMessage() . PHP_EOL);
    exit(1);
}
