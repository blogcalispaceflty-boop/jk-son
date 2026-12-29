<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegisterTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function register_page_is_accessible_to_guests()
    {
        $response = $this->get(route('register'));
        $response->assertStatus(200);
        $response->assertInertia(); // ensure Inertia response
    }

    /** @test */
    public function a_user_can_register_and_is_logged_in()
    {
        $payload = [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ];

        $response = $this->post(route('register.store'), $payload);

        $response->assertRedirect(route('blogs.index'));
        $this->assertAuthenticated();

        $this->assertDatabaseHas('users', [
            'email' => 'jane@example.com',
            'name' => 'Jane Doe',
            // role defaults to "user" as per controller
            'role' => 'user',
        ]);
    }
}
