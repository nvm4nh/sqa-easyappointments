# Easy!Appointments 1.6.1 cho moi truong kiem thu do an SQA/QC.
# Tai ban phat hanh chinh thuc (da co san thu vien Composer va asset), khong can build Node/Composer.
FROM php:8.3-apache

ARG EA_VERSION=1.6.1

RUN apt-get update \
 && apt-get install -y --no-install-recommends libpng-dev libjpeg62-turbo-dev libfreetype6-dev unzip curl ca-certificates \
 && docker-php-ext-configure gd --with-freetype --with-jpeg \
 && docker-php-ext-install -j"$(nproc)" gd mysqli pdo_mysql \
 && rm -rf /var/lib/apt/lists/*

RUN echo "date.timezone=Asia/Ho_Chi_Minh" > /usr/local/etc/php/conf.d/tz.ini

RUN curl -fsSL -o /tmp/ea.zip "https://github.com/alextselegidis/easyappointments/releases/download/${EA_VERSION}/easyappointments-${EA_VERSION}.zip" \
 && unzip -q /tmp/ea.zip -d /var/www/html \
 && rm /tmp/ea.zip

# Cau hinh rieng cho moi truong QA: BASE_URL cong 8888, DB trong Docker, email gui vao Mailpit
COPY config/config.php /var/www/html/config.php
COPY config/email.php /var/www/html/application/config/email.php

RUN chown -R www-data:www-data /var/www/html/storage
