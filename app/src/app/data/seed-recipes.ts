import { Recipe } from '../models/recipe.model';

export const seedRecipes: Recipe[] = [
  {
    id: 1,
    name: 'Паста с томатами и базиликом',
    image:
      'https://images.mrcook.app/recipe-image/0192def7-087c-7d12-8538-366e307cd823?cacheKey=U3VuLCAxMiBKYW4gMjAyNSAwMzozODoyNCBHTVQ=',
    description: 'Быстрая паста с ярким вкусом томатов, чеснока и свежего базилика.',
    type: 'dinner',
    cookTimeMinutes: 25,
    ingredients: [
      'Паста (спагетти) — 250 г',
      'Томаты — 4 шт',
      'Чеснок — 2 зубчика',
      'Оливковое масло — 2 ст. л.',
      'Базилик — 1 пучок',
      'Соль, перец — по вкусу'
    ],
    steps: [
      'Отварите пасту до состояния al dente.',
      'Обжарьте чеснок на оливковом масле, добавьте нарезанные томаты и тушите 8–10 минут.',
      'Смешайте пасту с соусом, добавьте базилик, приправьте солью и перцем.'
    ],
    isFavorite: false
  },
  {
    id: 2,
    name: 'Омлет с сыром',
    image:
      'https://buljon.ru/files/styles/recipe_large/public/images/recipes/2024-12/8TbxHsiFWDOEOhbQ-UCcK9250jpKnM9ZpmwCYMSVw6s.jpg?itok=xmR5Bjda',
    description: 'Классический нежный омлет — отличный завтрак на каждый день.',
    type: 'breakfast',
    cookTimeMinutes: 10,
    ingredients: [
      'Яйца — 3 шт',
      'Молоко — 50 мл',
      'Сыр — 60 г',
      'Соль — по вкусу',
      'Масло — 1 ч. л.'
    ],
    steps: [
      'Взбейте яйца с молоком и солью.',
      'Разогрейте сковороду, вылейте смесь.',
      'Добавьте тертый сыр, накройте крышкой и готовьте 3–4 минуты.'
    ],
    isFavorite: true
  },
  {
    id: 3,
    name: 'Лимонад с мятой',
    image:
      'https://avatars.mds.yandex.net/i?id=e58a6471cde7ac9e3c1b983939fb585226633af6-4820616-images-thumbs&n=13',
    description: 'Освежающий лимонад, который легко приготовить дома.',
    type: 'drink',
    cookTimeMinutes: 8,
    ingredients: [
      'Лимон — 2 шт',
      'Сахар — 2 ст. л.',
      'Вода — 800 мл',
      'Мята — 1 пучок',
      'Лед — по желанию'
    ],
    steps: [
      'Выжмите сок лимонов, цедру можно добавить по вкусу.',
      'Смешайте сок с водой и сахаром, размешайте до растворения.',
      'Добавьте мяту и лед, дайте настояться 5 минут.'
    ],
    isFavorite: false
  },
  {
    id: 4,
    name: 'Греческий салат',
    image:
      'https://i.ytimg.com/vi/1CLWt2nqErE/maxresdefault.jpg',
    description: 'Легкий салат с овощами, фетой и оливками.',
    type: 'lunch',
    cookTimeMinutes: 15,
    ingredients: [
      'Огурцы — 2 шт',
      'Томаты — 3 шт',
      'Сладкий перец — 1 шт',
      'Фета — 120 г',
      'Оливки — 80 г',
      'Оливковое масло — 2 ст. л.',
      'Орегано — по вкусу'
    ],
    steps: [
      'Нарежьте овощи крупными кусочками.',
      'Добавьте фету и оливки.',
      'Заправьте маслом и посыпьте орегано.'
    ],
    isFavorite: false
  },
  {
    id: 5,
    name: 'Овсяное печенье',
    image:
      'https://avatars.mds.yandex.net/i?id=7cf41efe880f499f9008ff777c9fe615_l-9211711-images-thumbs&n=13',
    description: 'Простое домашнее печенье — сладкий перекус к чаю.',
    type: 'dessert',
    cookTimeMinutes: 35,
    ingredients: [
      'Овсяные хлопья — 200 г',
      'Банан — 2 шт',
      'Мед — 1 ст. л.',
      'Корица — 1 ч. л.'
    ],
    steps: [
      'Разомните бананы вилкой и смешайте с медом.',
      'Добавьте хлопья и корицу, перемешайте.',
      'Сформируйте печенье и выпекайте 15–18 минут при 180°C.'
    ],
    isFavorite: false
  }
];
