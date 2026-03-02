export const TAROT_DECK = [
  { id: 'fool', name: 'Si Bodoh (The Fool)', meaning: 'Awal yang baru, kepolosan, spontanitas, semangat bebas.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar00.jpg' },
  { id: 'magician', name: 'Sang Penyihir (The Magician)', meaning: 'Manifestasi, kecerdikan, kekuatan, tindakan terinspirasi.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar01.jpg' },
  { id: 'high-priestess', name: 'Pendeta Wanita Tinggi (The High Priestess)', meaning: 'Intuisi, pengetahuan suci, feminin ilahi, pikiran bawah sadar.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar02.jpg' },
  { id: 'empress', name: 'Ibu Suri (The Empress)', meaning: 'Femininitas, kecantikan, alam, pengasuhan, kelimpahan.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar03.jpg' },
  { id: 'emperor', name: 'Kaisar (The Emperor)', meaning: 'Otoritas, kemapanan, struktur, figur ayah.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar04.jpg' },
  { id: 'hierophant', name: 'Sang Hierophant', meaning: 'Kebijaksanaan spiritual, keyakinan agama, konformitas, tradisi.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar05.jpg' },
  { id: 'lovers', name: 'Sang Pecinta (The Lovers)', meaning: 'Cinta, harmoni, hubungan, keselarasan nilai, pilihan.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar06.jpg' },
  { id: 'chariot', name: 'Kereta Perang (The Chariot)', meaning: 'Kontrol, kemauan keras, kesuksesan, tindakan, tekad.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar07.jpg' },
  { id: 'strength', name: 'Kekuatan (Strength)', meaning: 'Kekuatan, keberanian, persuasi, pengaruh, kasih sayang.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar08.jpg' },
  { id: 'hermit', name: 'Pertapa (The Hermit)', meaning: 'Pencarian jiwa, introspeksi, menyendiri, bimbingan batin.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar09.jpg' },
  { id: 'wheel-of-fortune', name: 'Roda Keberuntungan (Wheel of Fortune)', meaning: 'Keberuntungan, karma, siklus hidup, takdir, titik balik.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar10.jpg' },
  { id: 'justice', name: 'Keadilan (Justice)', meaning: 'Keadilan, kewajaran, kebenaran, sebab dan akibat, hukum.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar11.jpg' },
  { id: 'hanged-man', name: 'Pria Tergantung (The Hanged Man)', meaning: 'Jeda, penyerahan diri, melepaskan, perspektif baru.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar12.jpg' },
  { id: 'death', name: 'Kematian (Death)', meaning: 'Akhir, perubahan, transformasi, transisi.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar13.jpg' },
  { id: 'temperance', name: 'Moderasi (Temperance)', meaning: 'Keseimbangan, moderasi, kesabaran, tujuan.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar14.jpg' },
  { id: 'devil', name: 'Iblis (The Devil)', meaning: 'Sisi bayangan, keterikatan, kecanduan, pembatasan, seksualitas.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar15.jpg' },
  { id: 'tower', name: 'Menara (The Tower)', meaning: 'Perubahan mendadak, pergolakan, kekacauan, wahyu, kebangkitan.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar16.jpg' },
  { id: 'star', name: 'Bintang (The Star)', meaning: 'Harapan, iman, tujuan, pembaruan, spiritualitas.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar17.jpg' },
  { id: 'moon', name: 'Bulan (The Moon)', meaning: 'Ilusi, ketakutan, kecemasan, bawah sadar, intuisi.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar18.jpg' },
  { id: 'sun', name: 'Matahari (The Sun)', meaning: 'Positivitas, kegembiraan, kehangatan, kesuksesan, vitalitas.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar19.jpg' },
  { id: 'judgement', name: 'Penghakiman (Judgement)', meaning: 'Penghakiman, kelahiran kembali, panggilan batin, pengampunan.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar20.jpg' },
  { id: 'world', name: 'Dunia (The World)', meaning: 'Penyelesaian, integrasi, pencapaian, perjalanan.', image: 'https://www.sacred-texts.com/tarot/pkt/img/ar21.jpg' },
];

export const getRandomCard = () => TAROT_DECK[Math.floor(Math.random() * TAROT_DECK.length)];
export const getRandomCards = (count: number) => {
  const shuffled = [...TAROT_DECK].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};
