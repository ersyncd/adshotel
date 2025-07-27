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
            'price' => $this->faker->numberBetween(300000, 120000000),
            'size' => $this->faker->numberBetween(20, 100),
            'capacity' => $this->faker->numberBetween(1, 4),
            'services' => json_encode($this->faker->randomElements([
                'wifi',
                'tv',
                'minibar',
                'balcony',
                'air_conditioning',
                'room_service',
                'spa',
                'wellness',
                'poll',
            ], $this->faker->numberBetween(1, 4))),
            'bedType' => $this->faker->randomElement(['king', 'queen']),
            'type' => $this->faker->randomElement(['standard', 'deluxe', 'suite']),
            'status' => $this->faker->randomElement(['available', 'unavailable', 'maintenance']),
            'image' => $this->faker->randomElement([
                'images/rooms/luxury-hotel-reception-hall-lounge-restaurant-with-high-ceiling.webp',
                'images/rooms/modern-luxury-hotel-office-reception-lounge-with-meeting-room.webp',
                'images/rooms/modern-studio-apartment-design-with-bedroom-living-space.webp',
                'images/rooms/vecteezy_a-hotel-room-with-a-view-of-the-city-ai-generated_34293954.webp',
                'images/rooms/vecteezy_a-hotel-room-with-candles-lit-around-the-bed-ai-generated_31870921.webp',
                'images/rooms/vecteezy_a-room-in-a-hotel-or-bedroom_28217902.webp',
                'images/rooms/vecteezy_comfortable-pillow-decoration-on-bed-in-hotel-bedroom_2880862.webp',
                'images/rooms/vecteezy_modern-bedroom-interior-design-in-apartment-or-house-with_26600308.webp',
                'images/rooms/vecteezy_modern-hotel-interior_3585698.webp'
            ]),
        ];
    }
}
