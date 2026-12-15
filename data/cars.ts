export type Car = {
  id: string;
  name: string;
  type: "Hatchback" | "Sedan" | "SUV" | "MPV";
  seats: number;
  transmission: "Manual" | "Automatic";
  fuel: "Petrol" | "Diesel" | "Electric" | "CNG";
  pricePerDay: number;
  image: string;
  badge?: string;
};

export const cars: Car[] = [
  {
    id: "swift",
    name: "Maruti Swift",
    type: "Hatchback",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    pricePerDay: 1200,
    image: "/cars/swift.png",
    badge: "Best Value",
  },
  {
    id: "city",
    name: "Honda City",
    type: "Sedan",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    pricePerDay: 2000,
    image: "/cars/city.png",
  },
  {
    id: "creta",
    name: "Hyundai Creta",
    type: "SUV",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    pricePerDay: 2500,
    image: "/cars/creta.png",
    badge: "Most Popular",
  },
  {
    id: "thar",
    name: "Mahindra Thar",
    type: "SUV",
    seats: 4,
    transmission: "Manual",
    fuel: "Diesel",
    pricePerDay: 3000,
    image: "/cars/thar.png",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    type: "MPV",
    seats: 7,
    transmission: "Manual",
    fuel: "Diesel",
    pricePerDay: 3200,
    image: "/cars/innova.png",
    badge: "Family Pick",
  },
  {
    id: "nexon",
    name: "Tata Nexon EV",
    type: "SUV",
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    pricePerDay: 2800,
    image: "/cars/nexon.png",
    badge: "Zero Emission",
  },
];
