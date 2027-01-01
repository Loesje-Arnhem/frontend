export default defineAppConfig({
  wordpressApiUrl: '/wp-json/wp/v2/',
  loesjeApiUrl: '/wp-json/loesje/',
  woocommerceStoreApiUrl: '/wp-json/wc/store/v1/',
  woocommerceRestApiUrl: '/wp-json/wc/v3/',
  address: {
    title: 'Loesjes winkeltje',
    companyName: 'Loesje',
    street: 'Utrechtseweg 310',
    city: 'Arnhem',
    zipcode: '6812 AR',
    email: 'loesje@loesje.nl',
    emailShop: 'winkeltje@loesje.nl',
    iban: 'NL36INGB0001024080',
    kvk: '41048886',
    vat: 'NL007986257B02',
  },
  pageIds: {
    home: 6434,
    join: 430,
    about: 415,
    workshops: 362,
    posts: 757,
    shop: 30777,
    cart: 30779,
    checkout: 30780,
    newsletter: 27758,
    school: 114505,
  },
  mediaQueryStandAlone:
    '(display-mode: standalone), (display-mode: window-controls-overlay)',
  rssHead: {
    language: 'nl-NL',
    generator: 'Loesje rss generator 3000',
  },
  newsletterLists: {
    website: 'website',
    products: 'products',
  },
  clubCollect: {
    widgets: 'https://app.clubcollect.com/widgets.js',
  },
})
