/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfferItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  details?: string[];
  price?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'telpas' | 'dekoracijas' | 'meistarklases' | 'pankucinas';
  image: string;
}

export interface BookingDetails {
  date: string;
  timeSlot: string;
  parentName: string;
  phone: string;
  email: string;
  childAge: string;
  guestsCount: number;
  pancakeOrder: boolean;
  decorOrder: boolean;
  masterclassOrder: string;
  notes: string;
}
