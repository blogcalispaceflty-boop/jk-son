<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('analytics_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('session_id', 100)->unique();
            $table->string('ip_hash', 64)->nullable()->index();
            $table->string('country_code', 16)->default('Unknown')->index();
            $table->string('country_name', 80)->default('Unknown');
            $table->string('region', 80)->nullable();
            $table->string('city', 80)->nullable();
            $table->string('browser', 64)->default('Unknown')->index();
            $table->string('browser_version', 32)->nullable();
            $table->string('device_type', 32)->default('Unknown')->index();
            $table->string('os', 64)->default('Unknown')->index();
            $table->string('traffic_source', 64)->default('Direct')->index();
            $table->string('referrer_domain', 120)->nullable()->index();
            $table->string('utm_source', 100)->nullable()->index();
            $table->string('utm_medium', 100)->nullable();
            $table->string('utm_campaign', 120)->nullable();
            $table->string('entry_path', 255)->default('/');
            $table->string('last_path', 255)->default('/');
            $table->unsignedInteger('views_count')->default(0);
            $table->timestamp('started_at')->useCurrent()->index();
            $table->timestamp('last_activity_at')->useCurrent()->index();
            $table->unsignedInteger('duration_seconds')->default(0);
            $table->timestamps();
        });

        Schema::create('page_views', function (Blueprint $table) {
            $table->id();
            $table->foreignId('analytics_session_id')
                ->nullable()
                ->constrained('analytics_sessions')
                ->nullOnDelete();
            $table->string('session_id', 100)->index();
            $table->string('page_name', 120)->index();
            $table->string('route_name', 100)->nullable()->index();
            $table->string('path', 255)->index();
            $table->string('url', 500)->nullable();
            $table->unsignedInteger('engagement_seconds')->default(0);
            $table->timestamp('viewed_at')->useCurrent()->index();
            $table->timestamps();
        });

        Schema::create('analytics_daily_stats', function (Blueprint $table) {
            $table->id();
            $table->date('stat_date')->index();
            $table->string('path', 255)->index();
            $table->unsignedInteger('views')->default(0);
            $table->unsignedInteger('unique_sessions')->default(0);
            $table->unsignedInteger('conversions')->default(0);
            $table->unsignedInteger('avg_engagement_seconds')->default(0);
            $table->timestamps();

            $table->unique(['stat_date', 'path']);
        });

        if (Schema::hasTable('analytics_events')) {
            Schema::table('analytics_events', function (Blueprint $table) {
                if (! Schema::hasColumn('analytics_events', 'analytics_session_id')) {
                    $table->foreignId('analytics_session_id')
                        ->nullable()
                        ->after('id')
                        ->constrained('analytics_sessions')
                        ->nullOnDelete();
                }
                if (! Schema::hasColumn('analytics_events', 'page_name')) {
                    $table->string('page_name', 120)->nullable()->after('path');
                }
                if (! Schema::hasColumn('analytics_events', 'label')) {
                    $table->string('label', 150)->nullable()->after('target_key');
                }
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('analytics_events')) {
            Schema::table('analytics_events', function (Blueprint $table) {
                if (Schema::hasColumn('analytics_events', 'analytics_session_id')) {
                    $table->dropConstrainedForeignId('analytics_session_id');
                }
                if (Schema::hasColumn('analytics_events', 'page_name')) {
                    $table->dropColumn('page_name');
                }
                if (Schema::hasColumn('analytics_events', 'label')) {
                    $table->dropColumn('label');
                }
            });
        }

        Schema::dropIfExists('analytics_daily_stats');
        Schema::dropIfExists('page_views');
        Schema::dropIfExists('analytics_sessions');
    }
};
