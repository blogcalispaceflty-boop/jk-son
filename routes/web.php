<?php

use App\Http\Controllers\Admin\BlogBulkController;
use App\Http\Controllers\Admin\BlogCommentController;
use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use App\Http\Controllers\Admin\ContactEmailRecipientController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MarketingOverviewController;
use App\Http\Controllers\Admin\MarketingTeamController;
use App\Http\Controllers\Admin\UserManagementController;
use App\Http\Controllers\Admin\WcmsSeoController;
use App\Http\Controllers\Admin\WcmsSettingsController;
use App\Http\Controllers\Admin\WebsiteAnalyticsController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\BlogController as PublicBlogController;
use App\Http\Controllers\BlogInteractionController;
use App\Http\Controllers\ContactInquiryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\MarketingTeam\BlogController as MarketingBlogController;
use App\Http\Controllers\MarketingTeam\DashboardController as MarketingDashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

require __DIR__.'/analytics.php';

use App\Http\Controllers\AnalyticsConsentController;

Route::post(
    '/analytics/consent',
    [AnalyticsConsentController::class, 'store']
)->name('analytics.consent');

/*
|--------------------------------------------------------------------------
| Blog Likes and Comments
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    Route::post('/blogs/{blog}/like', [
        BlogInteractionController::class,
        'like',
    ])->name('blogs.like');

    Route::post('/blogs/{blog}/comments', [
        BlogInteractionController::class,
        'comment',
    ])->name('blogs.comments.store');
});

/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

Route::middleware('guest')->group(function () {
    Route::get('/login', [
        LoginController::class,
        'create',
    ])->name('login');

    Route::post('/login', [
        LoginController::class,
        'store',
    ])->name('login.store');

    Route::get('/register', [
        RegisterController::class,
        'create',
    ])->name('register');

    Route::post('/register', [
        RegisterController::class,
        'store',
    ])->name('register.store');
});

Route::post('/logout', [
    LogoutController::class,
    'destroy',
])->middleware('auth')->name('logout');

/*
|--------------------------------------------------------------------------
| Admin Dashboard and Comments
|--------------------------------------------------------------------------
*/

Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'role:admin'])
    ->group(function () {
        Route::get('/dashboard', [
            DashboardController::class,
            'index',
        ])->name('dashboard');

        Route::get('/comments', [
            BlogCommentController::class,
            'index',
        ])->name('comments.index');

        Route::delete('/comments/{comment}', [
            BlogCommentController::class,
            'destroy',
        ])->name('comments.destroy');

        Route::get(
            '/wcms/analytics/page',
            [WebsiteAnalyticsController::class, 'pageAnalytics']
        )->name('wcms.analytics.page');

        // These three MUST come before the resource route
        Route::get('blogs/export', [BlogBulkController::class, 'export'])->name('blogs.export');
        Route::post('blogs/bulk', [BlogBulkController::class, 'bulk'])->name('blogs.bulk');
        Route::patch('blogs/{blog}/status', [BlogBulkController::class, 'status'])->name('blogs.status');

        Route::prefix('contact-email-recipients')->name('contact-email-recipients.')->group(function () {
            Route::get('/', [ContactEmailRecipientController::class, 'index'])->name('index');
            Route::post('/', [ContactEmailRecipientController::class, 'store'])->name('store');
            Route::put('/{recipient}', [ContactEmailRecipientController::class, 'update'])->name('update');
            Route::patch('/{recipient}/toggle', [ContactEmailRecipientController::class, 'toggle'])->name('toggle');
            Route::delete('/{recipient}', [ContactEmailRecipientController::class, 'destroy'])->name('destroy');
        });

        Route::get('/users', [UserManagementController::class, 'index'])
            ->name('users.index');

        Route::post('/users', [UserManagementController::class, 'store'])
            ->name('users.store');

        Route::put('/users/{user}', [UserManagementController::class, 'update'])
            ->name('users.update');

        Route::delete('/users/{user}', [UserManagementController::class, 'destroy'])
            ->name('users.destroy');
    });

/*
|--------------------------------------------------------------------------
| Admin Marketing Overview
|--------------------------------------------------------------------------
*/

Route::get('/admin/marketing-dashboard', [
    MarketingOverviewController::class,
    'index',
])
    ->middleware(['auth', 'role:admin'])
    ->name('admin.marketing.dashboard');

/*
|--------------------------------------------------------------------------
| Admin Blog Management
|--------------------------------------------------------------------------
| Admin can manage all blogs.
|--------------------------------------------------------------------------
*/

Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'role:admin'])
    ->group(function () {
        Route::post('/blogs/upload-image', [
            AdminBlogController::class,
            'uploadImage',
        ])->name('blogs.upload-image');

        Route::resource('blogs', AdminBlogController::class);

        /*
        |--------------------------------------------------------------------------
        | WCMS Studio (Social Media Links)
        |--------------------------------------------------------------------------
        */

        Route::get('/wcms', [WcmsSettingsController::class, 'index'])->name('wcms.index');
        Route::put('/wcms/social', [WcmsSettingsController::class, 'updateSocial'])->name('wcms.social.update');

        /*
        |--------------------------------------------------------------------------
        | WCMS Phase 3: Advanced SEO, Analytics & Security
        |--------------------------------------------------------------------------
        */

        Route::get('/wcms/seo', [WcmsSeoController::class, 'index'])->name('wcms.seo.index');
        Route::post('/wcms/seo/pages', [WcmsSeoController::class, 'upsertPage'])->name('wcms.seo.pages.upsert');
        Route::post('/wcms/seo/sitemap', [WcmsSeoController::class, 'generateSitemap'])->name('wcms.seo.sitemap');

        /*
        |--------------------------------------------------------------------------
        | Website Analytics & Reports
        |--------------------------------------------------------------------------
        */

        Route::prefix('analytics')->name('analytics.')->group(function () {
            Route::get('/', [WebsiteAnalyticsController::class, 'index'])->name('index');
            Route::get('/pages', [WebsiteAnalyticsController::class, 'pages'])->name('pages');
            Route::get('/page-details', [WebsiteAnalyticsController::class, 'pageDetails'])->name('page-details');
            Route::get('/browsers', [WebsiteAnalyticsController::class, 'browsers'])->name('browsers');
            Route::get('/devices', [WebsiteAnalyticsController::class, 'devices'])->name('devices');
            Route::get('/geography', [WebsiteAnalyticsController::class, 'geography'])->name('geography');
            Route::get('/traffic-sources', [WebsiteAnalyticsController::class, 'trafficSources'])->name('traffic-sources');
            Route::get('/clicks', [WebsiteAnalyticsController::class, 'clicks'])->name('clicks');
            Route::get('/conversions', [WebsiteAnalyticsController::class, 'conversions'])->name('conversions');
            Route::get('/live', [WebsiteAnalyticsController::class, 'live'])->name('live');
            Route::get('/live-feed', [WebsiteAnalyticsController::class, 'liveFeed'])->name('live-feed');
            Route::get('/export', [WebsiteAnalyticsController::class, 'export'])->name('export');
        });
    });

/*
|--------------------------------------------------------------------------
| Marketing Team Member Management
|--------------------------------------------------------------------------
| Only admins can manage marketing members.
|--------------------------------------------------------------------------
*/

Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'role:admin'])
    ->group(function () {
        Route::get('/marketing-team', [
            MarketingTeamController::class,
            'index',
        ])->name('marketing-team.index');

        Route::post('/marketing-team', [
            MarketingTeamController::class,
            'store',
        ])->name('marketing-team.store');

        Route::put('/marketing-team/{member}', [
            MarketingTeamController::class,
            'update',
        ])->name('marketing-team.update');

        Route::delete('/marketing-team/{user}', [
            MarketingTeamController::class,
            'destroy',
        ])->name('marketing-team.destroy');
    });

/*
|--------------------------------------------------------------------------
| Marketing Dashboard and Blog Management
|--------------------------------------------------------------------------
| Marketing members manage their own blogs.
|--------------------------------------------------------------------------
*/

Route::prefix('marketing')
    ->name('marketing.')
    ->middleware(['auth', 'role:marketing'])
    ->group(function () {
        Route::get('/dashboard', [
            MarketingDashboardController::class,
            'index',
        ])->name('dashboard');

        // Keep specific routes before the dynamic {blog} routes.
        Route::get('/blogs/create', [
            MarketingBlogController::class,
            'create',
        ])->name('blogs.create');

        Route::post('/blogs', [
            MarketingBlogController::class,
            'store',
        ])->name('blogs.store');

        Route::post('/blogs/upload-image', [
            MarketingBlogController::class,
            'uploadImage',
        ])->name('blogs.upload-image');

        // Edit a marketing member's own blog, including drafts.
        Route::get('/blogs/{blog}/edit', [
            MarketingBlogController::class,
            'edit',
        ])->name('blogs.edit');

        Route::put('/blogs/{blog}', [
            MarketingBlogController::class,
            'update',
        ])->name('blogs.update');

        // Optional: delete a marketing member's own blog.
        Route::delete('/blogs/{blog}', [
            MarketingBlogController::class,
            'destroy',
        ])->whereNumber('blog')->name('blogs.destroy');
    });

/*
|--------------------------------------------------------------------------
| Public Blogs
|--------------------------------------------------------------------------
*/

Route::get('/blogs', [
    PublicBlogController::class,
    'index',
])->name('blogs.index');

Route::get('/blogs/{slug}', [
    PublicBlogController::class,
    'show',
])->name('blogs.show');
Route::permanentRedirect('/blog', '/blogs');

/*
|--------------------------------------------------------------------------
| Home
|--------------------------------------------------------------------------
*/

Route::get('/', [
    HomeController::class,
    'index',
])->name('home');

/*
|--------------------------------------------------------------------------
| About / Our Brand Story
|--------------------------------------------------------------------------
*/

Route::get('/our-brand-story', function () {
    return Inertia::render('About', [
        'locations' => [
            ['name' => 'New York', 'region' => 'USA'],
            ['name' => 'Los Angeles', 'region' => 'USA'],
            ['name' => 'Dubai', 'region' => 'UAE'],
            ['name' => 'Shanghai', 'region' => 'China'],
            ['name' => 'Shenzhen', 'region' => 'China'],
            ['name' => 'Hong Kong', 'region' => 'HK SAR'],
            ['name' => 'Mumbai', 'region' => 'India (HQ)'],
        ],
    ]);
})->name('about');
Route::permanentRedirect('/about', '/our-brand-story');

/*
|--------------------------------------------------------------------------
| Contact
|--------------------------------------------------------------------------
*/

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::post('/contact-inquiry', [ContactInquiryController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('contact.inquiry.store');

/*
|--------------------------------------------------------------------------
| Services
|--------------------------------------------------------------------------
*/

Route::get('/services', function () {
    return Inertia::render('Services');
})->name('services');
Route::permanentRedirect('/Services', '/services');

/*
|--------------------------------------------------------------------------
| Products
|--------------------------------------------------------------------------
*/

Route::get('/products', function () {
    return Inertia::render('Products');
})->name('products');
