<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class BookingMail extends Mailable
{
    use Queueable, SerializesModels;

    public array $bookingDto;

    /**
     * Create a new message instance.
     */
    public function __construct(array $bookingDto)
    {
        $this->bookingDto = $bookingDto;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address('akunpo5521@gmail.com', 'ADSHotel Corp'),
            subject: $this->bookingDto['room']['name'] . ' Booking Information.',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        function arrayToObjectRecursive($array): object
        {
            return json_decode(json_encode($array));
        }

        return new Content(
            view: 'emails.booking',
            with: [
                'booking' => arrayToObjectRecursive($this->bookingDto)
            ]
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
