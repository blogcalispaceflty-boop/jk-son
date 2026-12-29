<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('seo_pages', function (Blueprint $table) {
            $table->id();
            $table->string('route_name', 80)->nullable();
            $table->string('path')->unique();
            $table->string('meta_title');
            $table->text('meta_description')->nullable();
            $table->string('keywords', 500)->nullable();
            $table->string('og_image_path')->nullable();
            $table->string('canonical_url')->nullable();
            $table->string('robots', 64)->default('index, follow');
            $table->json('schema_json')->nullable();
            $table->timestamps();
        });

        Schema::create('broken_links', function (Blueprint $table) {
            $table->id();
            $table->string('source_url');
            $table->string('target_url');
            $table->unsignedSmallInteger('http_status')->nullable();
            $table->timestamp('last_checked_at')->nullable();
            $table->boolean('is_resolved')->default(false)->index();
            $table->timestamps();
        });

        Schema::create('analytics_events', function (Blueprint $table) {
            $table->id();
            $table->string('session_id', 100)->index();
            $table->string('event_type', 40)->index();
            $table->string('path', 255)->index();
            $table->string('target_key', 120)->nullable()->index();
            $table->string('country_code', 16)->default('Unknown')->index();
            $table->string('city', 80)->nullable();
            $table->string('device_type', 32)->default('desktop')->index();
            $table->string('browser', 40)->nullable();
            $table->string('os', 40)->nullable();
            $table->string('referrer', 255)->nullable();
            $table->timestamp('created_at')->useCurrent()->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('analytics_events');
        Schema::dropIfExists('broken_links');
        Schema::dropIfExists('seo_pages');
    }
};
