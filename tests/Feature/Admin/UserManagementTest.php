<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        // Create an admin user
        $this->admin = User::factory()->create([
            'role' => 'admin',
            'is_admin' => true,
        ]);
    }

    /** @test */
    public function admin_can_view_user_management_page()
    {
        $response = $this->actingAs($this->admin)
            ->get(route('admin.users.index'));

        $response->assertStatus(200);
        $response->assertInertia();
    }

    /** @test */
    public function admin_can_update_a_user_role()
    {
        $user = User::factory()->create(['role' => 'user']);

        $response = $this->actingAs($this->admin)
            ->patch(route('admin.users.update', $user), ['role' => 'marketing']);

        $response->assertRedirect();
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'role' => 'marketing',
        ]);
    }

    /** @test */
    public function admin_can_delete_a_user()
    {
        $user = User::factory()->create();

        $response = $this->actingAs($this->admin)
            ->delete(route('admin.users.destroy', $user));

        $response->assertRedirect();
        $this->assertDatabaseMissing('users', ['id' => $user->id]);
    }
}
