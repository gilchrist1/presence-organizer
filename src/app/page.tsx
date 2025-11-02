'use client';

import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, FileDown } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <div className="text-sm text-muted-foreground">
        Tableau de bord / <span className="text-foreground">Accueil</span>
      </div>

      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-pink-50 border-2 border-red-200 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Bonjour Josh!</h1>
            <p className="text-muted-foreground">C'est cool de t'avoir ici</p>
          </div>
          <div className="text-8xl">👋</div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          titre="Total Session"
          valeur="147"
          variation="+12% ce mois"
          variant="dark"
        />
        <StatCard
          titre="Taux d'assiduité"
          valeur="87.2%"
          variation="- 12% VS mois dernier"
        />
        <StatCard
          titre="Alertes actives"
          valeur="05"
          description="Nécessitent attention"
        />
        <StatCard
          titre="Participants"
          valeur="342"
          description="Ce mois"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <Button variant="ghost" className="rounded-none border-b-2 border-black px-6">
          Vue d'ensemble
        </Button>
        <Button variant="ghost" className="rounded-none px-6">
          Sessions détaillées
        </Button>
        <Button variant="ghost" className="rounded-none px-6">
          Analyses
        </Button>
        <Button variant="default" className="ml-auto">
          Exports
        </Button>
      </div>

      {/* Exports Section */}
      <div className="grid grid-cols-2 gap-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">Exports</h3>
              <p className="text-sm text-muted-foreground">Suivi des exports et téléchargements</p>
            </div>
            <select className="border rounded-lg px-3 py-2 text-sm">
              <option>Par dates</option>
            </select>
          </div>

          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileDown className="w-5 h-5" />
                  <span className="font-medium">Rapport_W1_M2</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Prêt
                  </Badge>
                  <Button size="sm">Télécharger</Button>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileDown className="w-5 h-5" />
                  <span className="font-medium">Rapport_W1_M2</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Prêt
                  </Badge>
                  <Button size="sm">Télécharger</Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">Rapports programmés</h3>
              <p className="text-sm text-muted-foreground">Génération automatique programmes de rapports</p>
            </div>
          </div>

          <Card className="p-8 flex flex-col items-center justify-center min-h-[200px]">
            <Button>Programmer un rapport</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
