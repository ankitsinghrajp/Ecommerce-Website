import { Product } from '@/types';

// Import product images
import iot1 from "../assets/iot1.jpeg";
import iot2 from "../assets/iot2.jpeg";
import iot3 from "../assets/iot3.jpeg";
import iot4 from "../assets/iot4.png";
import printer1 from "../assets/printer1.jpeg";
import printer2 from "../assets/printer2.jpeg";
import printer3 from "../assets/printer3.jpeg";
import printer4 from "../assets/printer4.avif";
import vending1 from "../assets/vending1.jpg";
import vending2 from "../assets/vending2.jpeg";
import vending3 from "../assets/vending3.jpg";
import vendinng4 from "../assets/vending4.jpg";
import lcd1 from "../assets/lcd1.jpeg";
import lcd2 from "../assets/lcd2.jpeg";
import lcd3 from "../assets/lcd3.jpeg";
import lcd4 from "../assets/lcd4.jpeg";
import sensor1 from "../assets/sensor1.jpg";
import sensor2 from "../assets/sensor2.jpeg";
import sensor3 from "../assets/sensor3.webp";
import sensor4 from "../assets/sensor4.webp";
import mcu1 from "../assets/mcu1.avif";
import mcu2 from "../assets/mcu2.jpeg";
import mcu3 from "../assets/mcu3.jpg";
import mcu4 from "../assets/mcu4.jpeg";

export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'ESP8266 Wi-Fi Module',
    price: 299.99,
    image: [iot1],
    description: 'The ESP8266 IoT module is a low-cost Wi-Fi microchip designed for seamless wireless communication. It is widely used in IoT projects, automation systems, and DIY electronics. With built-in TCP/IP protocol and microcontroller capability, it allows developers to connect sensors and devices to the internet with ease. Perfect for students, hobbyists, and professionals building IoT applications.',
    category: 'IOT Modules',
    inStock: true,
    rating: 4.1,
    reviews: 15
  },
  {
    id: '2',
    name: 'ESP32 Development Board (Wi-Fi + Bluetooth)',
    price: 100.99,
    image: [iot2],
    description: 'The ESP8266 IoT module is a low-cost Wi-Fi microchip designed for seamless wireless communication. It is widely used in IoT projects, automation systems, and DIY electronics. With built-in TCP/IP protocol and microcontroller capability, it allows developers to connect sensors and devices to the internet with ease. Perfect for students, hobbyists, and professionals building IoT applications.',
    category: 'IOT Modules',
    inStock: true,
    rating: 4.2,
    reviews: 127
  },
  {
    id: '3',
    name: 'SIM800L GSM/GPRS Module',
    price: 600.99,
    image: [iot3],
    description: 'The ESP8266 IoT module is a low-cost Wi-Fi microchip designed for seamless wireless communication. It is widely used in IoT projects, automation systems, and DIY electronics. With built-in TCP/IP protocol and microcontroller capability, it allows developers to connect sensors and devices to the internet with ease. Perfect for students, hobbyists, and professionals building IoT applications.',
    category: 'IOT Modules',
    inStock: true,
    rating: 5.0,
    reviews: 345
  },
  {
    id: '4',
    name: 'LoRa SX1278 Long Range Module',
    price: 400.99,
    image: [iot4],
    description: 'The ESP8266 IoT module is a low-cost Wi-Fi microchip designed for seamless wireless communication. It is widely used in IoT projects, automation systems, and DIY electronics. With built-in TCP/IP protocol and microcontroller capability, it allows developers to connect sensors and devices to the internet with ease. Perfect for students, hobbyists, and professionals building IoT applications.',
    category: 'IOT Modules',
    inStock: true,
    rating: 4.8,
    reviews: 45
  },
  {
    id: '5',
    name: 'HP DeskJet 2331 All-in-One Inkjet Printer',
    price: 4199,
    image: [printer1],
    description: 'A compact and affordable all-in-one printer designed for home and student use. Supports printing, scanning, and copying with easy USB connectivity.',
    category: 'Printer',
    inStock: true,
    rating: 4.6,
    reviews: 67
  },
  {
    id: '6',
    name: 'Canon PIXMA G2020 All-in-One Ink Tank Printer',
    price: 13540.00,
    image: [printer2,printer3, printer4],
    description: 'High-efficiency ink tank printer with low printing cost per page. Perfect for offices and students who need bulk printing with quality results.',
    category: 'Printer',
    inStock: true,
    rating: 4.6,
    reviews: 34
  },
  {
    id: '7',
    name: 'Epson EcoTank L3211 All-in-One Ink Tank Printer',
    price: 11500.00,
    image: [printer3],
    description: 'Reliable ink tank printer with ultra-low running cost. Offers fast printing speed, high page yield, and excellent print quality.',
    category: 'Printer',
    inStock: true,
    rating: 4.6,
    reviews: 11
  },
  {
    id: '8',
    name: 'Brother DCP-B7500D Multi-Function Laser Printer',
    price: 17500.00,
    image: [printer4],
    description: 'A professional-grade laser printer with duplex (two-sided) printing. Ideal for business and heavy-duty use with fast and sharp printing output.',
    category: 'Printer',
    inStock: true,
    rating: 4.6,
    reviews: 89
  },
  {
    id: '9',
    name: 'Coin Acceptor Module for Vending Machine',
    price: 1299.99,
    image: [vending1],
    description: 'High-precision electronic coin acceptor compatible with multiple coin sizes. Ideal for vending machines, arcade games, and kiosks.',
    category: 'Vending Machine Parts',
    inStock: true,
    rating: 4.7,
    reviews: 203
  },
  {
    id: '10',
    name: 'Spiral Coil for Snack Vending Machine',
    price: 799.00,
    image: [vending2],
    description: 'Premium single-origin coffee beans roasted to perfection. Rich, full-bodied flavor with notes of chocolate and caramel.',
    category: 'Vending Machine Parts',
    inStock: true,
    rating: 4.9,
    reviews: 100
  },
  {
    id: '11',
    name: 'Vending Machine Control Board',
    price: 4999.00,
    image: [vending3],
    description: 'Smart control board that manages payment systems, motors, and sensors in vending machines. Ensures efficient and reliable operation.',
    category: 'Vending Machine Parts',
    inStock: true,
    rating: 4.9,
    reviews: 200
  },
  {
    id: '12',
    name: 'Water Pump for Beverage Vending Machine',
    price: 2499.00,
    image: [vendinng4],
    description: 'Compact and powerful water pump suitable for hot and cold beverage vending machines. Provides consistent liquid flow.',
    category: 'Vending Machine Parts',
    inStock: true,
    rating: 4.9,
    reviews: 156
  },
  {
    id: '13',
    name: '16x2 Character LCD Display Module (Green Backlight)',
    price: 299.99,
    image: [lcd1],
    description: 'A basic alphanumeric display that can show 16 characters per line and 2 lines. Widely used in DIY electronics, Arduino, and embedded projects.',
    category: 'LCD Displays',
    inStock: true,
    rating: 4.5,
    reviews: 65
  },
  {
    id: '14',
    name: '20x4 Character LCD Display (Blue Backlight)',
    price: 349.99,
    image: [lcd2],
    description: 'High-quality LCD display with 20 characters x 4 lines. Suitable for projects requiring more text display like IoT dashboards and industrial devices.',
    category: 'LCD Displays',
    inStock: true,
    rating: 4.5,
    reviews: 78
  },
  {
    id: '15',
    name: '1.8 inch TFT Color LCD Display Module',
    price: 799.99,
    image: [lcd3],
    description: 'Compact full-color TFT LCD display with 128x160 resolution. Perfect for displaying images, graphics, and sensor data in IoT and robotics projects.',
    category: 'LCD Displays',
    inStock: true,
    rating: 4.5,
    reviews: 67
  },
  {
    id: '16',
    name: '2.4 inch TFT Touchscreen LCD Display Module',
    price: 1199.99,
    image: [lcd4],
    description: 'Touch-enabled TFT LCD with 320x240 resolution. Supports both text and graphics, ideal for interactive projects, Arduino, and Raspberry Pi applications.',
    category: 'LCD Displays',
    inStock: true,
    rating: 4.5,
    reviews: 100
  },
  {
    id: '17',
    name: 'DHT11 Temperature & Humidity Sensor Module',
    price: 159.99,
    image: [sensor1],
    description: '',
    category: 'Sensor',
    inStock: false,
    rating: 4.8,
    reviews: 12
  },
  {
    id: '18',
    name: 'HC-SR04 Ultrasonic Distance Sensor Module',
    price: 99,
    image: [sensor2],
    description: 'High-precision ultrasonic sensor for measuring distance between 2cm to 400cm. Ideal for robotics, obstacle detection, and smart parking systems.',
    category: 'Sensor',
    inStock: false,
    rating: 4.8,
    reviews: 23
  },
  {
    id: '19',
    name: 'MQ-2 Gas Sensor Module (Smoke & LPG Detection)',
    price: 199.99,
    image: [sensor3],
    description: 'Sensitive gas sensor for detecting LPG, smoke, alcohol, propane, and methane. Widely used in safety alarms and smart home projects.',
    category: 'Sensor',
    inStock: true,
    rating: 4.8,
    reviews: 94
  },
  {
    id: '20',
    name: 'IR Obstacle Avoidance Sensor Module',
    price: 34.99,
    image: [sensor4],
    description: 'Infrared-based sensor for detecting nearby objects. Perfect for line-following robots, automation, and security systems.',
    category: 'Sensor',
    inStock: true,
    rating: 4.7,
    reviews: 99
  },
  {
    id: '21',
    name: 'Arduino UNO R3 Development Board (ATmega328P)',
    price: 599,
    image: [mcu1],
    description: 'One of the most popular microcontroller boards for beginners and professionals. Supports Arduino IDE, easy USB programming, and multiple I/O pins for sensors and modules.',
    category: 'MCU Development Tools',
    inStock: true,
    rating: 4.4,
    reviews: 80
  },
  {
    id: '22',
    name: 'NodeMCU ESP8266 Wi-Fi Development Board',
    price: 349,
    image: [mcu2],
    description: 'Open-source IoT development board with built-in Wi-Fi based on ESP8266. Ideal for smart home, IoT, and automation projects.',
    category: 'MCU Development Tools',
    inStock: true,
    rating: 4.4,
    reviews: 30
  },
  {
    id: '23',
    name: 'Raspberry Pi Pico (RP2040 Microcontroller Board)',
    price: 450,
    image: [mcu3],
    description: 'Compact and powerful board featuring the RP2040 dual-core processor. Supports MicroPython and C/C++ programming, great for embedded and IoT projects.',
    category: 'MCU Development Tools',
    inStock: true,
    rating: 4.4,
    reviews: 65
  },
  {
    id: '24',
    name: 'STM32F103C8T6 “Blue Pill” Development Board',
    price: 609,
    image: [mcu4],
    description: 'A 32-bit ARM Cortex-M3 development board with high-speed performance. Widely used in robotics, industrial automation, and advanced embedded systems.',
    category: 'MCU Development Tools',
    inStock: true,
    rating: 4.4,
    reviews: 100
  }
];


