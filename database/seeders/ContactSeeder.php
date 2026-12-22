<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Contact;
use Illuminate\Database\Seeder;

class ContactSeeder extends Seeder
{
    public function run(): void
    {
        $messages = [
            [
                'name' => 'Giulia Ferretti',
                'email' => 'giulia.ferretti@example.it',
                'phone' => '+39 347 812 4590',
                'branch' => 'milano',
                'subject' => 'Preventivo Torta 18 Anni con Corona (40 persone)',
                'message' => 'Buongiorno, vorrei ordinare la Torta Reale 18 Anni a 3 piani con farcitura crema chantilly e frutti di bosco per sabato 18 del mese prossimo, ritiro presso la sede di Via Padova a Milano.',
                'is_read' => false,
            ],
            [
                'name' => 'Marco Bellini',
                'email' => 'marco.bellini@example.it',
                'phone' => '+39 339 540 2218',
                'branch' => 'crema',
                'subject' => 'Vassoio Gran Selezione Baklava da 2 kg',
                'message' => 'Salve, è possibile prenotare un vassoio da 2 kg di baklava mista e maamoul al pistacchio per domenica mattina con ritiro nel negozio di Viale De Gasperi a Crema?',
                'is_read' => true,
            ],
        ];

        foreach ($messages as $message) {
            Contact::query()->firstOrCreate(
                ['email' => $message['email'], 'subject' => $message['subject']],
                $message
            );
        }
    }
}
