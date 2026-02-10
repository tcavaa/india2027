export const tourCities = [
  {
    id: 'new-delhi',
    title: 'ნიუ-დელი',
    stay: '1 ღამე',
    coverImage: '/assets/images/covers/delhi.png',
    vibe: 'ცხარე ქაოსი და პირველი დღის ინდური მაგია',
    intro:
      'დელის დღე ვიწყებთ ინდურ ბაზარში ჩაცმით, მერე ისტორიულ ლეგენდებს ვსტუმრობთ და საღამოს რიქშით ქალაქის ნამდვილ ქაოსს ვიჭერთ.',
    mustSee: [
      'აქშარდჰამის ტაძარი (Akshardham Temple)',
      'ჰუმაიუნის მავზოლეუმი (Humayun Tomb)',
      'წითელი ციხე (Red Fort India)',
    ],
    localExperiences: ['პირველი გაჩერება: ინდური ბაზარი ჩასაცმელად', 'რიქშით გასეირნება'],
    themeClass: 'theme-delhi',
    days: [
      {
        number: 1,
        name: 'დიდი ჩამოსვლა',
        place: 'ინდური ბაზარი + დელის მინი ტური',
        activity:
          'ჯერ ინდური ბაზარი ინდური ვიდისთვის, მერე Akshardham Temple + Humayun Tomb + Red Fort India და ბოლოს რიქშებით დელის ქალაქის რეიდი',
        highlight: true,
        images: [
          '/assets/images/new-delhi/bazar.jpg',
          '/assets/images/new-delhi/AshardhamTempl.jpg',
          '/assets/images/new-delhi/HumayunTomb.jpg',
          '/assets/images/new-delhi/redfortindia.jpg',
        ],
      },
    ],
  },
  {
    id: 'gokarna',
    title: 'გოკარნა',
    stay: '5-6 დღე',
    coverImage: '/assets/images/covers/gokarna.png',
    vibe: 'პლაჟური, სულიერი, ფეხშიშველი და ცოტათი მზეზე წვა',
    intro:
      'გოკარნაში ვიქირავებთ სკუტერებს და ისე მოვივლით სხვადასხვა სანაპიროებს და სირობებს',
    mustSee: ['ომის პლაჟი (Om Beach)', 'კუდლეს პლაჟი (Kudle Beach)', 'ჰალფ მუნის პლაჟი (Half Moon Beach)'],
    localExperiences: ['მზის ამოსვლა ნებისმიერ სანაპიროზე', 'მეთევზეების დახმარება', 'სკუტერები'],
    themeClass: 'theme-gokarna',
    days: [
      {
        number: 1,
        name: 'ფეხები ქვიშაში',
        place: 'ომის პლაჟი',
        activity: 'მოპედის ქირაობა და ომის სანაპირო ქოქოსის',
        highlight: true,
        images: [
          '/assets/images/gokarna/day-1/town.png',
          '/assets/images/gokarna/day-1/ombeach.png',
        ],
      },
      {
        number: 2,
        name: 'მზის ამოსვლის ენერგია',
        place: 'Paradise Beach',
        activity: 'იოგა მზის ამოსვლაზე და ჩაი სანაპიროზე',
        images: [
          '/assets/images/gokarna/day-2/paradise-beach.jpg',
          '/assets/images/gokarna/day-2/sunrise.png',
        ],
      },
      {
        number: 3,
        name: 'სკუტერების ბანდა',
        place: 'Kudle Beach, Mahabaleshwar',
        activity: 'სკუტერით გასეირნება და Mahabaleshwara Temple',
        images: [
          '/assets/images/gokarna/day-3/kudlebeach.png',
          '/assets/images/gokarna/day-3/MahabaleswaraTemple.png',
        ],
      },
      {
        number: 4,
        name: 'ზღვის პროდუქტების გოკარნას სანაპიროზე',
        place: 'გოკარნას სანაპირო, Namaste კაფე',
        activity: 'ლოკალური ზღვის პროდუქტების ვახშამი და ცოცხალი აკუსტიკა',
        images: [
          '/assets/images/gokarna/day-4/gokarnabch.png',
          '/assets/images/gokarna/day-4/namaste.jpg',
        ],
      },
      {
        number: 5,
        name: 'პლაჟით ტვინი მოგეტყნა?',
        place: 'ჰაიკი Yana Caves',
        activity: 'ჰაიკი Yana Caves',
        images: [
          '/assets/images/gokarna/day-5/caves.jpeg',
          '/assets/images/gokarna/day-5/hike.png',
        ],
      },
      {
        number: 6,
        name: 'ჩილ დღე და დამშვიდობება',
        place: '',
        activity: 'ნახევარმთვარა სანაპირო და წავედით მთებში',
        images: [
          '/assets/images/gokarna/day-6/halfbeach.jpg'
        ],
      }
    ],
  },
  {
    id: 'shimla',
    title: 'შიმლა',
    stay: 'ფინალური გაჩერება',
    coverImage: '/assets/images/covers/Shimla.png',
    vibe: 'გრილი ჰაერი, მთის სიმშვიდე და პიზდა ბაბულიკა ხედები',
    intro:
      'შიმლა თავგადასავალს ასრულებს ფიჭვის ჰაერით და სათამაშო მატარებლის ნოსტალგიით. ტემპი ნელდება, მაგრამ ფოტოების განყოფილება აბსოლუტურ სიგიჟეში გადადის.',
    mustSee: ['მოლ როუდი (Mall Road)', 'ჯახუს ხედები (Jakhoo viewpoints)', 'Toy Train გასეირნება'],
    localExperiences: ['ჩაის დაგემოვნება', 'სასეირნო ბილიკები', 'ჰაიკები'],
    themeClass: 'theme-shimla',
    days: [
      {
        number: 1,
        name: 'მთებისკენ ჩამოსვლა კალკადან',
        place: 'Toy Train გასეირნება',
        activity: 'Toy Train და საღამოს გასეირნება, ცხელი ჩაის სობა',
        highlight: true,
        images: [
          '/assets/images/shimla/day-1/train.png',
          '/assets/images/shimla/day-1/train2.png'
        ],
      },
      {
        number: 2,
        name: 'ღრუბლების დევნა',
        place: 'ქალაქის ბოდიალი',
        activity: 'Mall Road და ქალაქის ბოდიალი',
        images: [
          '/assets/images/shimla/day-2/shimla.png',
          '/assets/images/shimla/day-2/shimla2.png',
          '/assets/images/shimla/day-2/shimla3.png'
        ],
      },
      {
        number: 3,
        name: 'Jakhu Temple',
        place: 'ჰაიკი Jakhu Temple',
        activity: 'ჰაიკი ან საბაგირო',
        images: [
          '/assets/images/shimla/day-3/jak.jpg',
          '/assets/images/shimla/day-3/jak2.jpg',
        ],
      },
      {
        number: 4,
        name: 'რბილი ფინალი',
        place: 'ჩილაობა სადმე რავიცი ტვინი მომეტყნა',
        activity: 'რაც გინდათ ის ქენით',
        images: [
          '/assets/images/shimla/day-4/da4.png'
        ],
      },
    ],
  },
]
