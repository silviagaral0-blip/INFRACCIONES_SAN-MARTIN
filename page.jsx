"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line
} from "recharts";

const dataTipo = [
  { tipo: "Vehículo no apto", cantidad: 120 },
  { tipo: "DS-009-2004-MTC", cantidad: 95 },
  { tipo: "Art. 195-199", cantidad: 80 },
];

const dataFecha = [
  { mes: "Ene", cantidad: 50 },
  { mes: "Feb", cantidad: 70 },
  { mes: "Mar", cantidad: 90 },
  { mes: "Abr", cantidad: 60 },
];

export default function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

      <Card>
        <CardContent>
          <h2 className="text-lg font-bold">Total de Infracciones</h2>
          <p className="text-3xl font-bold">350</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-lg font-bold mb-2">Tipos de Infracción</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataTipo}>
              <XAxis dataKey="tipo" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="cantidad" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-lg font-bold mb-2">Tendencia por Fecha</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dataFecha}>
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cantidad" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

    </div>
  );
}
