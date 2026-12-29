<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn(
            'analytics_sessions',
            'visitor_identity'
        )) {
            Schema::table('analytics_sessions', function (Blueprint $table) {
                $table->string('visitor_identity', 64)
                    ->nullable()
                    ->unique();
            });
        }

        Schema::table('page_views', function (Blueprint $table) {
            if (!Schema::hasColumn('page_views', 'ip_hash')) {
                $table->string('ip_hash', 64)
                    ->nullable()
                    ->index();
            }

            if (!Schema::hasColumn('page_views', 'ip_view_key')) {
                $table->string('ip_view_key', 64)
                    ->nullable()
                    ->unique();
            }

            $columns = [
                'browser' => 100,
                'browser_version' => 50,
                'device_type' => 50,
                'os' => 100,
                'country_code' => 10,
                'country_name' => 150,
                'traffic_source' => 100,
                'referrer_domain' => 255,
                'utm_source' => 150,
            ];

            foreach ($columns as $column => $length) {
                if (!Schema::hasColumn('page_views', $column)) {
                    $table->string($column, $length)
                        ->nullable();
                }
            }
        });

        Schema::table('blog_views', function (Blueprint $table) {
            if (!Schema::hasColumn('blog_views', 'ip_hash')) {
                $table->string('ip_hash', 64)
                    ->nullable()
                    ->after('user_id');
            }
        });

        if (Schema::hasColumn('blog_views', 'user_id')) {
            $column = Schema::getColumn('blog_views', 'user_id');

            if (!$column['nullable']) {
                Schema::table('blog_views', function (Blueprint $table) {
                    $table->unsignedBigInteger('user_id')
                        ->nullable()
                        ->change();
                });
            }
        }

        if (!$this->hasUniqueIndex(
            'blog_views',
            ['blog_id', 'ip_hash']
        )) {
            Schema::table('blog_views', function (Blueprint $table) {
                $table->unique(
                    ['blog_id', 'ip_hash'],
                    'blog_views_blog_ip_unique'
                );
            });
        }

        if (!$this->hasUniqueIndex(
            'page_views',
            ['ip_view_key']
        )) {
            Schema::table('page_views', function (Blueprint $table) {
                $table->unique(
                    'ip_view_key',
                    'page_views_ip_view_key_unique_v2'
                );
            });
        }

        if (!$this->hasUniqueIndex(
            'analytics_sessions',
            ['visitor_identity']
        )) {
            Schema::table('analytics_sessions', function (Blueprint $table) {
                $table->unique(
                    'visitor_identity',
                    'analytics_visitor_identity_unique_v2'
                );
            });
        }
    }

    private function hasUniqueIndex(
        string $table,
        array $columns
    ): bool {
        sort($columns);

        foreach (Schema::getIndexes($table) as $index) {
            $existingColumns = $index['columns'];

            sort($existingColumns);

            if (
                $index['unique'] &&
                $existingColumns === $columns
            ) {
                return true;
            }
        }

        return false;
    }

    public function down(): void
    {
        throw new \RuntimeException(
            'This analytics migration requires a reviewed manual rollback to preserve existing tracking data.'
        );
    }
};