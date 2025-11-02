'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, MessageSquare, User, QrCode, MapPin, Send, MessageCircle, Info } from 'lucide-react';

const participants = [
  { id: 'AM', nom: 'Alice Martin', statut: 'Confirmé', checkIns: 4, dernièreVue: '14:32:15', position: '48.8566, 2.3522' },
  { id: 'BD', nom: 'Bob Dupont', statut: 'En attente', checkIns: 0, dernièreVue: '-', position: '-' },
  { id: 'CR', nom: 'Claire Rousseau', statut: 'Timeout', checkIns: 0, dernièreVue: '14:28:45', position: '-' },
  { id: 'DC', nom: 'David Chen', statut: 'Confirmé', checkIns: 4, dernièreVue: '14:33:02', position: '48.8567, 2.3533' },
  { id: 'EW', nom: 'Emma Wilson', statut: 'Absent', checkIns: 0, dernièreVue: '-', position: '-' },
];

export default function ControlePage() {
  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <div className="text-sm text-muted-foreground">
        Tableau de bord / <span className="text-foreground">Contrôle en direct</span>
      </div>

      {/* Header with dropdown */}
      <div className="flex items-center justify-between">
        <select className="border rounded-lg px-4 py-2 text-sm font-medium">
          <option>Session</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-5 h-5 text-green-600" />
            <p className="text-sm font-medium text-muted-foreground">Présents</p>
          </div>
          <p className="text-3xl font-bold">2</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <MessageSquare className="w-5 h-5 text-orange-600" />
            <p className="text-sm font-medium text-muted-foreground">En attente</p>
          </div>
          <p className="text-3xl font-bold">1</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <User className="w-5 h-5 text-red-600" />
            <p className="text-sm font-medium text-muted-foreground">Non-répondus</p>
          </div>
          <p className="text-3xl font-bold">2</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <QrCode className="w-5 h-5 text-gray-600" />
            <p className="text-sm font-medium text-muted-foreground">Assiduité</p>
          </div>
          <p className="text-3xl font-bold">40%</p>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-2 gap-6">
        {/* Verification Section */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Contrôle des vérifications</h3>
            <Button variant="outline" size="sm" className="gap-2">
              <QrCode className="w-4 h-4" />
              Scanner QR
            </Button>
          </div>

          <div className="space-y-6">
            {/* Start Verification */}
            <div className="border rounded-lg p-6">
              <h4 className="font-medium mb-2">Démarrer une vérification spontanée</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Définissez le lieu et le rayon de vérification des présences
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Adresse ou coordonnées
                  </label>
                  <input
                    type="text"
                    defaultValue="123 Rue de la Paix, Paris"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Rayon de géo-clôture: 75m
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    defaultValue="75"
                    className="w-full"
                  />
                </div>

                <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-black flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Carte avec zone de 75m
                  </p>
                </div>

                <p className="text-xs text-muted-foreground">
                  En activant la géolocalisation, vous acceptez notre politique de confidentialité concernant le traitement des données de localisation.
                </p>
              </div>
            </div>

            {/* Geolocation Permissions */}
            <div className="border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium">Permissions géolocalisation</h4>
                  <p className="text-sm text-muted-foreground">
                    État des autorisations d'accès GPS des participants
                  </p>
                </div>
                <Badge variant="outline" className="text-orange-600">En attente</Badge>
              </div>

              <Card className="bg-muted/50 p-4 mb-4">
                <p className="text-sm font-medium mb-1">État actuel</p>
                <p className="text-xs text-muted-foreground">Permission géolocalisation</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 bg-white rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '40%' }} />
                  </div>
                  <span className="text-sm">Demande en cours...</span>
                </div>
              </Card>

              <Card className="bg-blue-50 p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium mb-1">Information participants</p>
                    <p className="text-muted-foreground">
                      Les participants recevront une demande d'autorisation de géolocalisation lors de leur première vérification. Alternatives disponibles: QR Code & marquage manuel.
                    </p>
                  </div>
                </div>
              </Card>

              <Button className="w-full mt-4 gap-2">
                <Send className="w-4 h-4" />
                Lancer vérification
              </Button>
            </div>
          </div>
        </Card>

        {/* Participants List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">État des participants</h3>
            <Button variant="outline" size="sm">Exporter</Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr>
                  <th className="text-left p-3 text-sm font-medium">Participant</th>
                  <th className="text-left p-3 text-sm font-medium">Statut</th>
                  <th className="text-left p-3 text-sm font-medium">Dernière réponse</th>
                  <th className="text-left p-3 text-sm font-medium">Position</th>
                  <th className="text-left p-3 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {participants.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/50">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                          {p.id}
                        </div>
                        <span className="text-sm font-medium">{p.nom}</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <Badge
                        className={
                          p.statut === 'Confirmé'
                            ? 'bg-green-100 text-green-700'
                            : p.statut === 'En attente'
                              ? 'bg-orange-100 text-orange-700'
                              : p.statut === 'Timeout'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-gray-100 text-gray-700'
                        }
                      >
                        {p.statut}
                      </Badge>
                    </td>
                    <td className="p-3 text-sm">{p.dernièreVue}</td>
                    <td className="p-3 text-sm">{p.position}</td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Send className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Info className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Verification History */}
          <div className="mt-8">
            <h4 className="font-semibold mb-4">Historique des vérifications</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Timeline des vérifications passées avec résultats agrégés
            </p>

            <div className="space-y-3">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">14:30:00</p>
                    <p className="text-sm text-muted-foreground">
                      18 confirmés • 5 timeouts • 25 ciblés
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-green-100 text-green-700">Terminé</Badge>
                    <Button variant="ghost" size="sm">Détails</Button>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">14:15:00</p>
                    <p className="text-sm text-muted-foreground">
                      22 confirmés • 3 timeouts • 25 ciblés
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-green-100 text-green-700">Terminé</Badge>
                    <Button variant="ghost" size="sm">Détails</Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
