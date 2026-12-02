/*
  Student Names: Henry Sanderson, Andres Eguez, Israel Muya
  File Name: about.css
  Current Date: 20 April 2025
*/

// Script by Henry. This generates the restaurant tiles.
// I wanted to have the data stored separately in a JSON file, but it didn't want to work.

var restaurant_data = [
  {
    "Name": "Centro Woodfired Pizzeria",
    "Type": "Local",
    "Category": "Pizza",
    "Rating": 4.7,
    "Filename": "centro.jpg",
    "Location": "50 W Center St",
    "Description": "Our mission is to provide our customers (our friends) with casual and fun dining experience with exceptional customer service and homemade fresh and creative food. Oh and a great selection of local micro brews & wine too!"
  },
  {
    "Name": "All American Diner",
    "Type": "Local",
    "Category": "American",
    "Rating": 4.3,
    "Filename": "all-american.jpg",
    "Location": "501 Main St",
    "Description": "After 22 years in the restaurant business Shane & Jessica Behunin bought the All American Diner in June 2010. We wanted to create a family operated mom and pop diner. Most of our employees have been with us for years and we consider them our family along with our many customers. We focus on good quality food at a good price and great service in a fun environment. Our decor is patriotic and are very proud to live in such a great country and community."
  },
  {
    "Name": "Chef Alfredo Ristorante Italiano",
    "Type": "Local",
    "Category": "Italian",
    "Rating": 4.6,
    "Filename": "chef-alfredo.jpg",
    "Location": "2313 UT-56 Suite 1",
    "Description": "Craving authentic Italian flavors in Cedar City? Look no further! At Chef Alfredo, we bring Italy to your table with mouthwatering pastas, perfectly seasoned meats, and a warm, inviting atmosphere. Whether you're here for a family gathering, a romantic date night, or just a quick bite, we make every meal an unforgettable experience."
  },
  {
    "Name": "Chili's Grill & Bar",
    "Type": "Chain",
    "Category": "American",
    "Rating": 3.9,
    "Filename": "chilis.jpg",
    "Location": "1237 Sage Dr",
    "Description": "Bold Southwestern flavors and classic American grill dishes in a lively, family-friendly atmosphere."
  },
  {
    "Name": "Milt's Stage Stop",
    "Type": "Local",
    "Category": "Steakhouse",
    "Rating": 4.3,
    "Filename": "milts-stage-stop.jpg",
    "Location": "3560 East Highway 14",
    "Description": "Milt’s is Cedar City’s best steak and seafood restaurant. A Southern Utah historical dining experience since 1956. Serving only the best in Steaks, Prime Rib, Seafood, Alaskan King Crab, Lobster and a fresh Salad Bar, complimented with a full bar. A rustic log cabin atmosphere tucked away in a beautiful mountain setting… so bring your camera! We’re only a beautiful 10 minute drive from Cedar City. Close enough to civilization for a quick trip but far enough for a great getaway. A truly unique Cedar City Restaurant experience."
  },
  {
    "Name": "Lighthouse Seafood and Grill",
    "Type": "Local",
    "Category": "American, Seafood",
    "Rating": 4.4,
    "Filename": "lighthouse-seafood.jpg",
    "Location": "1180 Sage Dr. Suite F",
    "Description": "Our mission is to become Cedar City's number one choice for seafood, steaks, chicken, salads, and desserts. We are committed to providing a consistently exceptional and welcoming experience for our guests. We believe in excellence of food and service, and are committed to creating a unique and special dining experience for everyone who comes to eat with us. All of our seafood is fresh, cooked to order, and seasoned to perfection by our talented chefs. We are committed to keeping our standards high. Lighthouse Seafood and Grill is proud to serve Cedar City."
  },
  {
    "Name": "Pork Belly's Eatery & Catering Co.",
    "Type": "Semi-Local",
    "Category": "Barbecue",
    "Rating": 4.3,
    "Filename": "pork-bellys.jpg",
    "Location": "565 S Main St",
    "Description": "Porkbelly’s always boasts American Dining with Flare and respects the tradition of Home-Style food with amazing flavor and our own twists! Pork Belly’s Eatery & Catering CO. has the best home-style breakfast, lunch, and dinner options in Cedar City and St George, UT. We offer smoked meats, homemade buttermilk biscuits, unique eggs Benedict’s, Tacos, Burgers, and so much more! We’re sure that the whole family will love their entire dining experience. Each location was designed and created by the original owners, Eddie and Kate, who have sold the Saint George and Cedar City locations to sole proprietors. With that said, menu options, flavors and operating hours will vary from each location."
  },
  {
    "Name": "Rusty's Ranch House",
    "Type": "Local",
    "Category": "Steakhouse, Barbecue",
    "Rating": 4,
    "Filename": "rustys.jpg",
    "Location": "2275 UT-14",
    "Description": "Cedar City's finest steakhouse restaurant serving the freshest \"cut to order\" steaks, BBQ ribs, chicken and seafood. Rusty's also serves assorted salads, pasta and appetizers in the Cedar City and Southern Utah area - and we are less than 5 minutes from downtown. Your Cedar City restaurant dining experience will be second to none for that special anniversary, birthday or... just that rejuvenating memorable \"night out\". You'll experience a rustic ranch style setting with a stunning mountain view."
  },
  {
    "Name": "Brody's Mexican Restaurant",
    "Type": "Local",
    "Category": "Mexican",
    "Rating": 4.3,
    "Filename": "brodys.jpg",
    "Location": "1166 S Sage Dr. Suite C",
    "Description": "If you're looking for a delicious Mexican meal, you'll definitely want to check out Brody's Mexican Restaurant! Not only do we have amazing food, but our service is top-notch too. We make sure that each and every one of our guests feels welcome and taken care of. So come on over to Brody's, and see what all the fuss is about!"
  },
  {
    "Name": "Mandarin",
    "Type": "Local",
    "Category": "Chinese",
    "Rating": 4.4,
    "Filename": "mandarin.jpg",
    "Location": "255 N Main St",
    "Description": "Located in the former Train Depot, Mandarin gives you authentic Chinese cuisine."
  },
  {
    "Name": "Lupita's Mexican Food",
    "Type": "Local",
    "Category": "Mexican",
    "Rating": 4.1,
    "Filename": "lupitas.jpg",
    "Location": "2052 Cross Hollow Rd",
    "Description": "Lupita's Mexican Restaurant serves good food with large portions and freshly made tortillas."
  },
  {
    "Name": "La Casa Don Miguel",
    "Type": "Local",
    "Category": "Mexican",
    "Rating": 4.2,
    "Filename": "don-miguel.jpg",
    "Location": "453 S Main St",
    "Description": "Welcome to La Casa Don Miguel, Home of Southern Utah's finest Mexican cuisine. La Casa Don Miguel is a small Mexican restaurant owned and operated by the Leon family. We are located in the heart of Cedar City, Utah. We provide customers with sizzling fajitas, south of the border margaritas, ice-cold beer, and made from scratch meals."
  },
  {
    "Name": "Bunnisa's Thai Cuisine",
    "Type": "Local",
    "Category": "Thai",
    "Rating": 4.5,
    "Filename": "bunnisas.jpg",
    "Location": "5 N Main St. Suite 301",
    "Description": "Authentic Thai food, established in 2019."
  },
  {
    "Name": "Bowman's Cowboy Kitchen",
    "Type": "Local",
    "Category": "American",
    "Rating": 4.5,
    "Filename": "bowmans.jpg",
    "Location": "3052 N Iron Springs Rd",
    "Description": "Home-style food available for breakfast, lunch and dinner! Beer and wine license! Located near Iron Springs Resort on Iron Springs Road. Two miles past Sonrise Church."
  },
  {
    "Name": "Arby's",
    "Type": "Chain",
    "Category": "American",
    "Rating": 3.2,
    "Filename": "arbys.jpg",
    "Location": "927 W 200 N",
    "Description": "Quick-service spot famous for roast beef sandwiches and curly fries, perfect for meals on the go."
  },
  {
    "Name": "Erawan Thai Cuisine",
    "Type": "Local",
    "Category": "Thai",
    "Rating": 4.2,
    "Filename": "erawan.jpg",
    "Location": "1190 Sage Dr. Suite D",
    "Description": "We are a Thai restaurant dedicated to serving authentic and flavorful Thai cuisine made with fresh, high-quality ingredients. Our menu offers a wide variety of traditional dishes, and we proudly cater to diverse dietary needs with vegan and gluten-free options. Whether you’re craving classic favorites or exploring new flavors, we’re here to provide a delicious and inclusive dining experience for everyone."
  },
  {
    "Name": "Amber Kay's Cafe",
    "Type": "Local",
    "Category": "American",
    "Rating": 5,
    "Filename": "amber-kay.jpg",
    "Location": "1327 South Interstate",
    "Description": "Amber Kay's Cafe is a local gem with friendly staff and fresh, fantastic food. Recently relocated to a spacious new spot, it now accommodates more guests, reducing wait times. The cafe offers great food, service, and a welcoming atmosphere. Visitors praise the ample parking and reasonable prices. Whether stopping by for breakfast or a quick pick-me-up, this cafe delivers delicious meals and a friendly owner."
  },
  {
    "Name": "Pizza Factory",
    "Type": "Local",
    "Category": "Pizza",
    "Rating": 3.7,
    "Filename": "pizza-factory.jpg",
    "Location": "131 S Main St",
    "Description": "Conveniently located in Cedar City, we serve the city and Southern Utah University. Whether you’re in need of a lunch date, looking for a pizza pie or pasta dish for dinner, require someone to cater your next party or need a party room, the Pizza Factory can serve you. We use only the freshest ingredients for our food and we promise to deliver quality cuisine. Our salad bar is the best in town and our freshly-made pizza and pasta are without equal."
  },
  {
    "Name": "The Bistro",
    "Type": "Local",
    "Category": "American",
    "Rating": 4.6,
    "Filename": "bistro.jpg",
    "Location": "1294 S Interstate Dr Courtyard",
    "Description": "Eat. Drink. Connect. Your food and beverage destination for refreshing breakfast choices in the morning, and a variety of dinner, beer, and wine options in the evening. The Bistro also offers specialty beverages made with Starbucks® coffee to help you get a jump on the day. The Bistro is located inside the new Marriott Courtyard."
  },
  {
    "Name": "Applebee's",
    "Type": "Chain",
    "Category": "American",
    "Rating": 3.9,
    "Filename": "applebees.jpg",
    "Location": "1352 S Providence Center Dr",
    "Description": "Neighborhood Grill + Bar - your local restaurant."
  },
  {
    "Name": "DoughnutsVille",
    "Type": "Local",
    "Category": "Doughnuts",
    "Rating": 4.4,
    "Filename": "doughnutsville.jpg",
    "Location": "943 S Main St. Suite 5",
    "Description": "At Doughnutsville, we pride ourselves on being Cedar City's authentic doughnut shop. Our doughnuts are made fresh daily, using Premium Dawn Food \"Raised A\" donut mix, which results in a more quality donut. From the light and fluffy texture to the rich, sweet glaze, every doughnut is a testament to our commitment to quality and taste. Whether you prefer a traditional glazed doughnut, a decadent chocolate-covered delight, or a sprinkle-topped treat, we have something to satisfy every craving."
  },
  {
    "Name": "Bruno's Italian",
    "Type": "Local",
    "Category": "Italian, Pizza",
    "Rating": 4.1,
    "Filename": "brunos.jpg",
    "Location": "1744 W Royal Hunte Dr",
    "Description": "Locally owned Italian restaurant in Cedar City, UT. Our food is prepared fresh each morning with ingredients and recipes perfected by the original owners, Tony and Nina Bruno. Pleasant service and food that is lovingly prepared makes us a hidden gem in Cedar City. Stop by and see for yourself!"
  }
]

for (var i = 0; i < restaurant_data.length; i++) {
    var restaurant = restaurant_data[i];
    console.log(restaurant);
    var restaurant_card = $("<div>", {
        class: "restaurant-card",
        id: i,
        html: `<img src="./images/Restaurant Images/${restaurant.Filename}" alt="${restaurant.Name}">
        <h2>${restaurant.Name}</h2>
        <p><strong>Cuisine:</strong> ${restaurant.Type} ${restaurant.Category}</p>
        <p><strong>Rating:</strong> ${restaurant.Rating}</p>
        <p><strong>Address:</strong> ${restaurant.Location}</p>
        <p class="description">${restaurant.Description}</p>`,
        click: function() {
            $(this).children(".description").slideToggle(500);
        },
        style: `background-color: ${Math.random() / 3 + 0.6}`
    });
    // var a = restaurant_card.getElementById();
    $(".restaurant-grid").append(restaurant_card);
    $(`#${i} .description`).hide();
}
