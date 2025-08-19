import React from "react";
import ReactDOM from "react-dom/client";

/*  Low Level Plan 
* Header
    -logo
    -Nav Items

* Body
    -Search
    -RestaurantContainer
    -RestaurantCard
        -Img
        -Name of Res , Star Rating , cuisine , delivery time.

* Footer
    -Copyright
    -links
    -Address
    -Contact

*/

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png"
        />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const RestaurantCard = (props) => {

  const { name, cuisines, avgRating, costForTwo, deliveryTime, cloudinaryImageId,} = props?.resData?.info;
  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          cloudinaryImageId
        }
        alt="res-food"
      />

      <h3>{name}</h3>
      <h4>{cuisines}</h4>
      <h4>{avgRating}</h4>
      <h4>{costForTwo}</h4>
      <h4>{deliveryTime} Mins</h4>
    </div>
  );
};

const resList = [
  // Baskin Robbins
  {
    info: {
      id: "561280",
      name: "Baskin Robbins Happyness Shakes",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/2/12/80ce771f-7329-4df8-968d-5923700c02e0_561280.jpg",
      locality: "Koramangala",
      areaName: "Koramangala",
      costForTwo: "₹250 for two",
      cuisines: ["Beverages", "Desserts"],
      avgRating: 4.6,
      avgRatingString: "4.6",
      totalRatingsString: "2.1K+",
      sla: { deliveryTime: 28 },
    },
  },

  // KFC
  {
    info: {
      id: "671928",
      name: "KFC",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/9/377e9327-3ca7-48ac-b36c-96f5bf6e186a_671928.JPG",
      locality: "7th Block",
      areaName: "Koramangala",
      costForTwo: "₹400 for two",
      cuisines: ["Burgers", "Fast Food", "Rolls & Wraps"],
      avgRating: 4.2,
      avgRatingString: "4.2",
      totalRatingsString: "5.3K+",
      sla: { deliveryTime: 21 },
    },
  },

  // Burger King
  {
    info: {
      id: "5934",
      name: "Burger King",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/ac30c19f-5572-448a-9c6a-44be9d986625_5934.jpg",
      locality: "Koramangala",
      areaName: "Koramangala",
      costForTwo: "₹350 for two",
      cuisines: ["Burgers", "American"],
      avgRating: 4.2,
      avgRatingString: "4.2",
      totalRatingsString: "102K+",
      sla: { deliveryTime: 23 },
    },
  },

  // Nandhana Palace
  {
    info: {
      id: "18973",
      name: "Nandhana Palace",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/21/c16228db-0f86-484e-b3b4-2fb707f22b76_18973.jpg",
      locality: "Koramangala",
      areaName: "Koramangala",
      costForTwo: "₹500 for two",
      cuisines: ["Biryani", "Andhra", "South Indian", "North Indian"],
      avgRating: 4.4,
      avgRatingString: "4.4",
      totalRatingsString: "40K+",
      sla: { deliveryTime: 18 },
    },
  },

  // Candice's Gourmet
  {
    info: {
      id: "158855",
      name: "Candice's Gourmet Sandwiches & Wraps",
      cloudinaryImageId: "d1331113564b015c9d55c48ff48a2553",
      locality: "5th Block",
      areaName: "Koramangala",
      costForTwo: "₹600 for two",
      cuisines: ["Salads", "Sandwich", "Snacks"],
      avgRating: 4.6,
      avgRatingString: "4.6",
      totalRatingsString: "4.3K+",
      sla: { deliveryTime: 26 },
    },
  },

  // Chinita Real Mexican Food
  {
    info: {
      id: "41913",
      name: "Chinita Real Mexican Food",
      cloudinaryImageId: "29fc772cc06b07a4b018e4971d96c9a3",
      locality: "Koramangala",
      areaName: "Koramangala",
      costForTwo: "₹750 for two",
      cuisines: ["Mexican", "Salads", "Desserts", "Beverages"],
      avgRating: 4.5,
      avgRatingString: "4.5",
      totalRatingsString: "7.8K+",
      sla: { deliveryTime: 26 },
    },
  },

  // NH1 Bowls
  {
    info: {
      id: "390057",
      name: "NH1 Bowls - Highway To North",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/8/b1e9f652-dc8d-4789-9710-6485ec06846e_390057.jpg",
      locality: "6th Block",
      areaName: "Koramangala",
      costForTwo: "₹250 for two",
      cuisines: ["North Indian", "Punjabi", "Home Food"],
      avgRating: 4.6,
      avgRatingString: "4.6",
      totalRatingsString: "1.3K+",
      sla: { deliveryTime: 15 },
    },
  },

  // WeFit
  {
    info: {
      id: "643665",
      name: "WeFit - Protein Bowls, Salads & Sandwiches",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/2/3/01f48b92-adaf-444d-a404-f49d23f0bf6c_643665.jpg",
      locality: "Patel Narayana Reddy Layout",
      areaName: "Ejipura",
      costForTwo: "₹250 for two",
      cuisines: ["Healthy Food", "Salads", "Keto", "Snacks"],
      avgRating: 4.6,
      avgRatingString: "4.6",
      totalRatingsString: "661",
      sla: { deliveryTime: 25 },
    },
  },

  // Daily Kitchen
  {
    info: {
      id: "750225",
      name: "Daily Kitchen - Everyday Homely Meals",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/10/8f5cea18-dacd-4392-a877-8444e6a0e8aa_750225.jpg",
      locality: "6th Block",
      areaName: "Koramangala",
      costForTwo: "₹250 for two",
      cuisines: ["Home Food", "Indian", "North Indian", "Thalis"],
      avgRating: 4.4,
      avgRatingString: "4.4",
      totalRatingsString: "772",
      sla: { deliveryTime: 15 },
    },
  },

  // Subway
  {
    info: {
      id: "656392",
      name: "Subway",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/113d790a-4937-4b7a-a7d3-51cbbabdd50a_656392.jpg",
      locality: "1st Block",
      areaName: "Koramangala",
      costForTwo: "₹350 for two",
      cuisines: ["Sandwich", "Salads", "Wrap", "Healthy Food"],
      avgRating: 4.4,
      avgRatingString: "4.4",
      totalRatingsString: "4.3K+",
      sla: { deliveryTime: 18 },
    },
  },

  // Chaayos
  {
    info: {
      id: "263485",
      name: "Chaayos Chai+Snacks=Relax",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2024/4/17/dfbcecfc-b380-4648-930a-b9b56b21e781_263485.JPG",
      locality: "Koramangala 8th Block",
      areaName: "Koramangala",
      costForTwo: "₹250 for two",
      cuisines: [
        "Bakery",
        "Beverages",
        "Chaat",
        "Desserts",
        "Snacks",
        "Street Food",
      ],
      avgRating: 4.5,
      avgRatingString: "4.5",
      totalRatingsString: "5.1K+",
      sla: { deliveryTime: 17 },
    },
  },

  // Pizza Bakery
  {
    info: {
      id: "718430",
      name: "The Pizza Bakery - Wood Fired Sourdough",
      cloudinaryImageId: "0335dd45be555d0a4187255e57d2ca88",
      locality: "BTM Layout",
      areaName: "Koramangala",
      costForTwo: "₹700 for two",
      cuisines: ["Pizzas", "Pastas", "Italian", "Desserts"],
      avgRating: 4.5,
      avgRatingString: "4.5",
      totalRatingsString: "2.6K+",
      sla: { deliveryTime: 25 },
    },
  },

  // Third Wave Coffee
  {
    info: {
      id: "38634",
      name: "Third Wave Coffee",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/7/15/77b98331-896e-46e2-9ba2-bebd8b03103e_38634.JPG",
      locality: "Koramangala",
      areaName: "Koramangala",
      costForTwo: "₹400 for two",
      cuisines: ["Beverages", "Bakery", "Continental"],
      avgRating: 4.6,
      avgRatingString: "4.6",
      totalRatingsString: "7.0K+",
      sla: { deliveryTime: 14 },
    },
  },
];


const Body = () => {
  return (
    <div className="body">
      <div className="search">Search</div>

      <div className="res-container">
        {resList.map((restaurant) => (
          <RestaurantCard
            key={restaurant?.info?.id}
            resData={restaurant}
          />
        ))}
      </div>
    </div>
  );
};


const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
