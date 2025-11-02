'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, FileText, CheckCircle, Mail, TrendingUp } from 'lucide-react';

export default function FormulairesPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Formulaires d'évaluation</h1>
          <p className="text-muted-foreground">
            Créez, distribuez et analysez vos formulaires d'évaluation
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Créer un formulaire
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <Button
          variant={activeTab === 'overview' ? 'default' : 'ghost'}
          className="rounded-none"
          onClick={() => setActiveTab('overview')}
        >
          Vue d'ensemble
        </Button>
        <Button
          variant={activeTab === 'creation' ? 'default' : 'ghost'}
          className="rounded-none"
          onClick={() => setActiveTab('creation')}
        >
          Création
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <FileText className="w-5 h-5 text-muted-foreground" />
            <p className="text-sm font-medium text-muted-foreground">Total formulaires</p>
          </div>
          <p className="text-3xl font-bold mb-1">2</p>
          <p className="text-sm text-muted-foreground">+2 ce mois</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-5 h-5 text-muted-foreground" />
            <p className="text-sm font-medium text-muted-foreground">Formulaires actifs</p>
          </div>
          <p className="text-3xl font-bold mb-1">1</p>
          <p className="text-sm text-muted-foreground">En cours de collecte</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <p className="text-sm font-medium text-muted-foreground">Réponses totales</p>
          </div>
          <p className="text-3xl font-bold mb-1">2</p>
          <p className="text-sm text-muted-foreground">+12 cette semaine</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-5 h-5 text-muted-foreground" />
            <p className="text-sm font-medium text-muted-foreground">Taux de réponse</p>
          </div>
          <p className="text-3xl font-bold mb-1">78%</p>
          <p className="text-sm text-muted-foreground">+5% vs mois dernier</p>
        </Card>
      </div>

      {/* Formulaires List */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-1">Mes formulaires</h2>
          <p className="text-sm text-muted-foreground">Gérez vos formulaires d'évaluation</p>
        </div>

        <Card>
          <div className="border-b px-6 py-4">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground">
              <div className="col-span-4">Titre</div>
              <div className="col-span-2">Statut</div>
              <div className="col-span-2">Réponses</div>
              <div className="col-span-2">Créé le</div>
              <div className="col-span-2">Actions</div>
            </div>
          </div>

          <div className="divide-y">
            <div className="px-6 py-4">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4">
                  <p className="font-medium mb-1">Évaluation Formation Web</p>
                  <p className="text-sm text-muted-foreground">
                    Évaluez votre expérience de formation
                  </p>
                </div>
                <div className="col-span-2">
                  <Badge className="bg-green-100 text-green-700">Publié</Badge>
                </div>
                <div className="col-span-2">
                  <p className="font-medium">24</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm">1/15/2024</p>
                </div>
                <div className="col-span-2 flex gap-2">
                  <Button size="sm" variant="outline">Modifier</Button>
                  <Button size="sm" variant="outline">Partager</Button>
                  <Button size="sm" variant="outline">Dupliquer</Button>
                </div>
              </div>
            </div>

            <div className="px-6 py-4">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4">
                  <p className="font-medium mb-1">Feedback Session Marketing</p>
                  <p className="text-sm text-muted-foreground">
                    Votre avis sur la session marketing digital
                  </p>
                </div>
                <div className="col-span-2">
                  <Badge className="bg-orange-100 text-orange-700">Brouillon</Badge>
                </div>
                <div className="col-span-2">
                  <p className="font-medium">0</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm">1/20/2024</p>
                </div>
                <div className="col-span-2 flex gap-2">
                  <Button size="sm" variant="outline">Modifier</Button>
                  <Button size="sm" variant="outline">Publier</Button>
                  <Button size="sm" variant="outline">Dupliquer</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
