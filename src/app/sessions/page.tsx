'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Upload, FileText } from 'lucide-react';
import type { Session } from '@/lib/types';

const sessionsData: Session[] = [
  {
    id: '1',
    nom: 'Sécurité Informatique',
    date: '1/15/2024',
    lieu: 'Salle A101',
    mode: 'présentiel',
    inscrits: 25,
    présents: 23,
    assiduité: 92,
    statut: 'terminée',
  },
  {
    id: '2',
    nom: 'Réunion Équipe Projet Alpha',
    date: '1/16/2024',
    lieu: 'Visioconférence',
    mode: 'distanciel',
    inscrits: 12,
    présents: 11,
    assiduité: 92,
    statut: 'en cours',
  },
  {
    id: '3',
    nom: 'Design Thinking',
    date: '1/17/2024',
    lieu: 'Espace créatif B2',
    mode: 'hybride',
    inscrits: 18,
    présents: 16,
    assiduité: 89,
    statut: 'planifiée',
  },
];

export default function SessionsPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  if (showCreateForm) {
    return (
      <div className="space-y-8">
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground">
          Tableau de bord / <span className="text-foreground">Sessions</span>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="col-span-2">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6" />
                <div>
                  <h2 className="text-xl font-bold">Création de session</h2>
                  <p className="text-sm text-muted-foreground">
                    Configurez votre atelier et gérez les participants
                  </p>
                </div>
              </div>

              <Tabs value={currentStep.toString()} className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="0">Session</TabsTrigger>
                  <TabsTrigger value="1">Vérification</TabsTrigger>
                  <TabsTrigger value="2">Documents</TabsTrigger>
                  <TabsTrigger value="3">Participants</TabsTrigger>
                </TabsList>

                <TabsContent value="0" className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="nom">Nom de la session *</Label>
                      <Input
                        id="nom"
                        placeholder="Formation sécurité 2024"
                        defaultValue="Formation sécurité 2024"
                      />
                    </div>

                    <div>
                      <Label htmlFor="type">Type de session</Label>
                      <select
                        id="type"
                        className="w-full border rounded-lg px-3 py-2 text-sm"
                      >
                        <option>Présentiel</option>
                        <option>Distanciel</option>
                        <option>Hybride</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Décrivez le contenu et les objectifs de la session"
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor="adresse">Adresse *</Label>
                      <Input
                        id="adresse"
                        placeholder="123 Rue de la Formation, 75001 Paris"
                        defaultValue="123 Rue de la Formation, 75001 Paris"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="debut">Date et heure de début *</Label>
                        <Input id="debut" type="datetime-local" />
                      </div>
                      <div>
                        <Label htmlFor="fin">Date et heure de fin *</Label>
                        <Input id="fin" type="datetime-local" />
                      </div>
                    </div>

                    <div>
                      <Label>Planning journalier</Label>
                      <Button variant="outline" size="sm" className="mt-2">
                        Ajouter un jour
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="2" className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">
                      Ajouter des documents dans le cadre de la session
                    </h3>
                    <Card className="p-12 border-2 border-dashed">
                      <div className="flex flex-col items-center gap-4">
                        <Upload className="w-12 h-12 text-muted-foreground" />
                        <div className="text-center">
                          <p className="font-medium mb-1">Glisser et déposer</p>
                          <Button variant="default">Parcourir mes fichiers</Button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="3" className="space-y-6">
                  <div className="flex gap-4 mb-6">
                    <Input placeholder="Nom complet" />
                    <Input placeholder="Email" type="email" />
                    <Input placeholder="Numéro" type="tel" />
                    <Button>Ajouter</Button>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">
                      Insérer un fichier regroupant les participants
                    </h3>
                    <Card className="p-12 border-2 border-dashed">
                      <div className="flex flex-col items-center gap-4">
                        <Upload className="w-12 h-12 text-muted-foreground" />
                        <div className="text-center">
                          <p className="font-medium mb-1">Glisser et déposer</p>
                          <Button variant="default">Parcourir mes fichiers</Button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5" />
                <h3 className="font-semibold">Récapitulatif</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Progression: {currentStep * 25}%</p>
                  <div className="h-2 bg-muted rounded-full">
                    <div
                      className="h-full bg-black rounded-full transition-all"
                      style={{ width: `${currentStep * 25}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Nom de session</span>
                  <span className="font-medium">-</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Dates configurées</span>
                  <span className="font-medium">-</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Planning journalier</span>
                  <span className="font-medium">-</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Participants</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">QR Codes générés</span>
                  <span className="font-medium">Non</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Consentement</span>
                  <span className="font-medium">Requis</span>
                </div>
              </div>

              <Button className="w-full mt-6" onClick={() => setCurrentStep(Math.min(3, currentStep + 1))}>
                Étape suivante
              </Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <div className="text-sm text-muted-foreground">
        Tableau de bord / <span className="text-foreground">Accueil</span>
      </div>

      {/* Welcome Banner - Simplified */}
      <Card className="bg-gradient-to-r from-blue-50 to-pink-50 border-2 border-red-200 p-8">
        <h1 className="text-4xl font-bold">Bonjour Josh!</h1>
        <p className="text-muted-foreground">C'est cool de t'avoir ici</p>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="bg-black text-white p-6">
          <p className="text-sm text-gray-300 mb-3">Total Session</p>
          <p className="text-4xl font-bold mb-1">147</p>
          <p className="text-sm text-gray-400">+12% ce mois</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-3">Taux d'assiduité</p>
          <p className="text-4xl font-bold mb-1">87.2%</p>
          <p className="text-sm text-muted-foreground">- 12% VS mois dernier</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-3">Alertes actives</p>
          <p className="text-4xl font-bold mb-1">05</p>
          <p className="text-sm text-muted-foreground">Nécessitent attention</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-3">Participants</p>
          <p className="text-4xl font-bold mb-1">342</p>
          <p className="text-sm text-muted-foreground">Ce mois</p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <Button variant="ghost" className="rounded-none px-6">Vue d'ensemble</Button>
        <Button variant="default" className="rounded-none px-6">Sessions détaillées</Button>
        <Button variant="ghost" className="rounded-none px-6">Analyses</Button>
        <Button variant="ghost" className="rounded-none px-6 ml-auto">Exporter</Button>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Filtres et recherche</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Filtrez les données selon vos critères
        </p>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <Label>Recherche</Label>
            <Input placeholder="Nom de session, lieu..." />
          </div>
          <div>
            <Label>Organisme</Label>
            <select className="w-full border rounded-lg px-3 py-2 text-sm">
              <option>Tous les organismes</option>
            </select>
          </div>
          <div>
            <Label>Lieu</Label>
            <select className="w-full border rounded-lg px-3 py-2 text-sm">
              <option>Tous les lieux</option>
            </select>
          </div>
          <div>
            <Label>Statut</Label>
            <select className="w-full border rounded-lg px-3 py-2 text-sm">
              <option>Tous les statuts</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <Badge variant="outline">Sessions cette semaine</Badge>
          <Badge variant="outline">TechCorp uniquement</Badge>
        </div>
      </Card>

      {/* Sessions Table */}
      <Card>
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h3 className="font-semibold">Sessions (3)</h3>
            <p className="text-sm text-muted-foreground">
              Liste complète des sessions avec détails d'assiduité
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Exporter</Button>
            <Button size="sm" onClick={() => setShowCreateForm(true)}>
              Créer une session
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left p-4 text-sm font-medium">Session</th>
                <th className="text-left p-4 text-sm font-medium">Date</th>
                <th className="text-left p-4 text-sm font-medium">Lieu</th>
                <th className="text-left p-4 text-sm font-medium">Mode</th>
                <th className="text-left p-4 text-sm font-medium">Inscrits</th>
                <th className="text-left p-4 text-sm font-medium">Présents</th>
                <th className="text-left p-4 text-sm font-medium">Assiduité</th>
                <th className="text-left p-4 text-sm font-medium">Statut</th>
                <th className="text-left p-4 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {sessionsData.map((session) => (
                <tr key={session.id} className="hover:bg-muted/50">
                  <td className="p-4 font-medium">{session.nom}</td>
                  <td className="p-4 text-sm">{session.date}</td>
                  <td className="p-4 text-sm">{session.lieu}</td>
                  <td className="p-4">
                    <Badge variant="outline">{session.mode}</Badge>
                  </td>
                  <td className="p-4 text-sm">{session.inscrits}</td>
                  <td className="p-4 text-sm">{session.présents}</td>
                  <td className="p-4">
                    <Badge className="bg-green-100 text-green-700">{session.assiduité}%</Badge>
                  </td>
                  <td className="p-4">
                    <Badge
                      className={
                        session.statut === 'terminée'
                          ? 'bg-gray-100 text-gray-700'
                          : session.statut === 'en cours'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                      }
                    >
                      {session.statut}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Button variant="ghost" size="sm">⋮</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
