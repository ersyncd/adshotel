<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Room>
 */
class RoomFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->unique()->words(2, true),
            'slug' => $this->faker->unique()->slug,
            'description' => $this->faker->paragraph,
            'price' => $this->faker->numberBetween(300000, 1200000),
            'capacity' => $this->faker->numberBetween(1, 4),
            'type' => $this->faker->randomElement(['standard', 'deluxe', 'suite']),
            'status' => $this->faker->randomElement(['available', 'maintenance', 'unavailable']),
            'image' => 'rooms/room-' . $this->faker->numberBetween(1, 6) . '.jpg',
        ];
    }
}
