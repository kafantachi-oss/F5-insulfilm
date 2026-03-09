import React from 'react';

export interface Film {
  id: string;
  name: string;
  type: 'Ceramic' | 'Carbon' | 'Metallic' | 'Dyed';
  category: 'Arquitetônica' | 'Automotiva' | 'Segurança' | 'Decorativa' | 'Alta Performance';
  vlt: number; // Visible Light Transmission
  irr: number; // Infrared Rejection
  uvr: number; // UV Rejection
  price: number;
  stock: number;
  image: string;
  description: string;
  isFeatured?: boolean;
}

export const MOCK_FILMS: Film[] = [
  {
    id: '1',
    name: 'X-TREME CERAMIC 05',
    type: 'Ceramic',
    category: 'Alta Performance',
    vlt: 5,
    irr: 95,
    uvr: 99,
    price: 150,
    stock: 12,
    image: 'https://picsum.photos/seed/film1/400/300',
    description: 'Película de cerâmica de alta performance com rejeição de calor extrema e máxima privacidade.',
    isFeatured: true
  },
  {
    id: '2',
    name: 'ULTRA CARBON 20',
    type: 'Carbon',
    category: 'Automotiva',
    vlt: 20,
    irr: 70,
    uvr: 99,
    price: 95,
    stock: 45,
    image: 'https://picsum.photos/seed/film2/400/300',
    description: 'Equilíbrio perfeito entre estética e proteção térmica com tecnologia de carbono.',
    isFeatured: true
  },
  {
    id: '3',
    name: 'NANO TECH 35',
    type: 'Ceramic',
    category: 'Arquitetônica',
    vlt: 35,
    irr: 88,
    uvr: 99,
    price: 120,
    stock: 28,
    image: 'https://picsum.photos/seed/film3/400/300',
    description: 'Tecnologia nano-cerâmica ideal para residências e escritórios que buscam claridade e conforto.',
    isFeatured: false
  },
  {
    id: '4',
    name: 'STEALTH SHIELD 50',
    type: 'Metallic',
    category: 'Segurança',
    vlt: 50,
    irr: 60,
    uvr: 99,
    price: 80,
    stock: 15,
    image: 'https://picsum.photos/seed/film4/400/300',
    description: 'Película de segurança que reforça o vidro contra impactos sem alterar a transparência.',
    isFeatured: false
  },
  {
    id: '5',
    name: 'FROSTED DECOR',
    type: 'Dyed',
    category: 'Decorativa',
    vlt: 70,
    irr: 10,
    uvr: 99,
    price: 65,
    stock: 30,
    image: 'https://picsum.photos/seed/film5/400/300',
    description: 'Efeito jateado para divisórias de vidro, garantindo privacidade com elegância.',
    isFeatured: false
  },
  {
    id: '6',
    name: 'TITANIUM PRO 70',
    type: 'Metallic',
    category: 'Alta Performance',
    vlt: 70,
    irr: 92,
    uvr: 99,
    price: 180,
    stock: 8,
    image: 'https://picsum.photos/seed/film6/400/300',
    description: 'O que há de mais moderno em controle solar sem escurecer o ambiente.',
    isFeatured: true
  }
];

export type UserRole = 'Admin' | 'Client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Lead {
  id: string;
  name: string;
  email?: string;
  phone: string;
  car?: string;
  productOfInterest?: string;
  environmentType?: string;
  status: 'new' | 'contact' | 'scheduled' | 'done';
  value: number;
  date: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  lastService: string;
}

export interface Collaborator {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'inactive';
  rating: number;
}

export interface AgendaEvent {
  id: string;
  title: string;
  client: string;
  time: string;
  type: string;
}

export const MOCK_LEADS: Lead[] = [];

export const MOCK_CLIENTS: Client[] = [];

export const MOCK_COLLABORATORS: Collaborator[] = [
  { id: '1', name: 'Marcos Técnico', role: 'Instalador Sênior', status: 'active', rating: 4.9 },
  { id: '2', name: 'Felipe Silva', role: 'Instalador Pleno', status: 'active', rating: 4.7 },
  { id: '3', name: 'Aline Souza', role: 'Atendimento', status: 'active', rating: 5.0 },
];

export const MOCK_AGENDA: AgendaEvent[] = [];

export const MOCK_SALES_DATA = [
  { name: 'Jan', sales: 0, users: 0 },
  { name: 'Feb', sales: 0, users: 0 },
  { name: 'Mar', sales: 0, users: 0 },
  { name: 'Apr', sales: 0, users: 0 },
  { name: 'May', sales: 0, users: 0 },
  { name: 'Jun', sales: 0, users: 0 },
  { name: 'Jul', sales: 0, users: 0 },
];
