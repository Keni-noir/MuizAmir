import { StaticImageData } from "next/image";
import TD1 from "/public/images/TD1.jpeg";
import TD2 from "/public/images/TD2.jpeg";
import TD3 from "/public/images/TD3.jpeg";
import TD4 from "/public/images/TD4.jpeg";
import TD5 from "/public/images/TD5.jpeg";
import TD6 from "/public/images/TD6.jpeg";
import TD7 from "/public/images/TD7.jpeg";
import TD8 from "/public/images/TD8.jpeg";
import TD9 from "/public/images/TD9.jpeg";
import TD10 from "/public/images/TD10.jpeg";
import TD11 from "/public/images/TD11.jpeg";
import TD12 from "/public/images/TD12.jpeg";
import TD13 from "/public/images/TD13.jpeg";
import TD14 from "/public/images/TD14.jpeg";
import TD15 from "/public/images/TD15.jpeg";
import TD16 from "/public/images/TD16.jpeg";
import TD17 from "/public/images/TD17.jpeg";
import TD18 from "/public/images/TD18.jpeg";
import TD19 from "/public/images/TD19.jpeg";
import TD20 from "/public/images/TD20.jpeg";
import AK1 from "/public/images/AK1.jpeg";
import AK2 from "/public/images/AK2.jpeg";
import AK3 from "/public/images/AK3.jpeg";
import AK4 from "/public/images/AK4.jpeg";
import AK5 from "/public/images/AK5.jpeg";
import AK6 from "/public/images/AK6.jpeg";
import AK7 from "/public/images/AK7.jpeg";
import AK8 from "/public/images/AK8.jpeg";
import AK9 from "/public/images/AK9.jpeg";
import AK10 from "/public/images/AK10.jpeg";
import AK11 from "/public/images/AK11.jpeg";
import AK12 from "/public/images/AK12.jpeg";
import AK13 from "/public/images/AK13.jpeg";
import AK14 from "/public/images/AK14.jpeg";
import AK15 from "/public/images/AK15.jpeg";
import AK16 from "/public/images/AK16.jpeg";
import AK17 from "/public/images/AK17.jpeg";
import AK18 from "/public/images/AK18.jpeg";
import AK19 from "/public/images/AK19.jpeg";
import AK20 from "/public/images/AK20.jpeg";
import AK21 from "/public/images/AK21.jpeg";
import AK22 from "/public/images/AK22.jpeg";
import AK23 from "/public/images/AK23.jpeg";

export interface Product {
  id: number;
  title: String;
  price: number;
  img: StaticImageData;
  category?: String;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Classic White Shirt",
    price: 7500,
    img: TD1,
    category:"Tye & Dye"
  },
  {
    id: 2,
    title: "Urban Fit Hoodie",
    price: 9000,
    img: TD2,
    category:"Tye & Dye"
  },
  {
    id: 3,
    title: "Minimalist Dress",
    price: 12500,
    img: TD3,
    category:"Tye & Dye"
  },
  {
    id: 4,
    title: "Minimalist Dress",
    price: 12500,
    img: TD4,
    category:"Tye & Dye"
  },
  {
    id: 5,
    title: "Minimalist Dress",
    price: 12500,
    img: TD5,
    category:"Tye & Dye"
  },
  {
    id: 6,
    title: "Minimalist Dress",
    price: 12500,
    img: TD6,
    category:"Tye & Dye"
  },
  {
    id: 7,
    title: "Minimalist Dress",
    price: 12500,
    img: TD7,
    category:"Tye & Dye"
  },
  {
    id: 8,
    title: "Minimalist Dress",
    price: 12500,
    img: TD8,
    category:"Tye & Dye"
  },
  {
    id: 9,
    title: "Minimalist Dress",
    price: 12500,
    img: TD9,
    category:"Tye & Dye"
  },
  {
    id: 10,
    title: "Minimalist Dress",
    price: 12500,
    img: TD10,
    category:"Tye & Dye"
  },
  {
    id: 11,
    title: "Minimalist Dress",
    price: 12500,
    img: TD11,
    category:"Tye & Dye"
  },
  {
    id: 12,
    title: "Minimalist Dress",
    price: 12500,
    img: TD12,
    category:"Tye & Dye"
  },
  {
    id: 13,
    title: "Minimalist Dress",
    price: 12500,
    img: TD13,
    category:"Tye & Dye"
  },
  {
    id: 14,
    title: "Minimalist Dress",
    price: 12500,
    img: TD14,
    category:"Tye & Dye"
  },
  {
    id: 15,
    title: "Minimalist Dress",
    price: 12500,
    img: TD15,
    category:"Tye & Dye"
  },
  {
    id: 16,
    title: "Minimalist Dress",
    price: 12500,
    img: TD16,
    category:"Tye & Dye"
  },
  {
    id: 17,
    title: "Minimalist Dress",
    price: 12500,
    img: TD17,
    category:"Tye & Dye"
  },
  {
    id: 18,
    title: "Minimalist Dress",
    price: 12500,
    img: TD18,
    category:"Tye & Dye"
  },
  {
    id: 19,
    title: "Minimalist Dress",
    price: 12500,
    img: TD19,
    category:"Tye & Dye"
  },
  {
    id: 20,
    title: "Minimalist Dress",
    price: 12500,
    img: TD20,
    category:"Tye & Dye"
  },
  {
    id: 21,
    title: "Minimalist Dress",
    price: 12500,
    img: AK1,
    category:"Ankara"
  },
  {
    id: 22,
    title: "Minimalist Dress",
    price: 12500,
    img: AK2,
    category:"Ankara"
  },
  {
    id: 23,
    title: "Minimalist Dress",
    price: 12500,
    img: AK3,
    category:"Ankara"
  },
  {
    id: 24,
    title: "Minimalist Dress",
    price: 12500,
    img: AK4,
    category:"Ankara"
  },
  {
    id: 25,
    title: "Minimalist Dress",
    price: 12500,
    img: AK5,
    category:"Ankara"
  },
  {
    id: 26,
    title: "Minimalist Dress",
    price: 12500,
    img: AK6,
    category:"Ankara"
  },
  {
    id: 27,
    title: "Minimalist Dress",
    price: 12500,
    img: AK7,
    category:"Ankara"
  },
  {
    id: 28,
    title: "Minimalist Dress",
    price: 12500,
    img: AK8,
    category:"Ankara"
  },
  {
    id: 29,
    title: "Minimalist Dress",
    price: 12500,
    img: AK9,
    category:"Ankara"
  },
  {
    id: 30,
    title: "Minimalist Dress",
    price: 12500,
    img: AK10,
    category:"Ankara"
  },
  {
    id: 31,
    title: "Minimalist Dress",
    price: 12500,
    img: AK11,
    category:"Ankara"
  },
  {
    id: 32,
    title: "Minimalist Dress",
    price: 12500,
    img: AK12,
    category:"Ankara"
  },
  {
    id: 33,
    title: "Minimalist Dress",
    price: 12500,
    img: AK13,
    category:"Ankara"
  },
  {
    id: 34,
    title: "Minimalist Dress",
    price: 12500,
    img: AK14,
    category:"Ankara"
  },
  {
    id: 35,
    title: "Minimalist Dress",
    price: 12500,
    img: AK15,
    category:"Ankara"
  },
  {
    id: 36,
    title: "Minimalist Dress",
    price: 12500,
    img: AK16,
    category:"Ankara"
  },
  {
    id: 37,
    title: "Minimalist Dress",
    price: 12500,
    img: AK17,
    category:"Ankara"
  },
  {
    id: 38,
    title: "Minimalist Dress",
    price: 12500,
    img: AK18,
    category:"Ankara"
  },
  {
    id: 39,
    title: "Minimalist Dress",
    price: 12500,
    img: AK19,
    category:"Ankara"
  },
  {
    id: 40,
    title: "Minimalist Dress",
    price: 12500,
    img: AK20,
    category:"Ankara"
  },
  {
    id: 41,
    title: "Minimalist Dress",
    price: 12500,
    img: AK21,
    category:"Ankara"
  },
  {
    id: 42,
    title: "Minimalist Dress",
    price: 12500,
    img: AK22,
    category:"Ankara"
  },
  {
    id: 43,
    title: "Minimalist Dress",
    price: 12500,
    img: AK23,
    category:"Ankara"
  },
];
