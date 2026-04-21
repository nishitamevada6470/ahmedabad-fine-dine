import Types "../types/restaurant";
import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Text "mo:core/Text";

module {
  // ── Seed menu data ────────────────────────────────────────────────────────

  public func seedMenuItems(items : List.List<Types.MenuItem>) : () {
    let seed : [Types.MenuItem] = [
      // ── Appetizers ──────────────────────────────────────────────────────
      {
        id = 1;
        name = "Paneer Tikka";
        description = "Tender cottage cheese cubes marinated in spiced yogurt and grilled in the tandoor — served with mint chutney and onion rings";
        priceRupees = 299.0;
        category = #Appetizers;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 2;
        name = "Hara Bhara Kabab";
        description = "Crisp patties of spinach, green peas, and fresh herbs, shallow-fried to a golden crust — a garden-fresh Gujarati favourite";
        priceRupees = 249.0;
        category = #Appetizers;
        dietaryTags = [#Vegetarian, #Vegan];
        available = true;
      },
      {
        id = 3;
        name = "Dahi Ke Sholay";
        description = "Crispy bread triangles stuffed with spiced hung curd and paneer, pan-fried and served with sweet tamarind chutney";
        priceRupees = 279.0;
        category = #Appetizers;
        dietaryTags = [#Vegetarian];
        available = true;
      },
      {
        id = 4;
        name = "Veg Seekh Kabab";
        description = "Minced mixed vegetables and paneer blended with aromatic spices, shaped on skewers and grilled over charcoal";
        priceRupees = 269.0;
        category = #Appetizers;
        dietaryTags = [#Vegetarian, #Spicy];
        available = true;
      },
      // ── Mains ────────────────────────────────────────────────────────────
      {
        id = 5;
        name = "Dal Makhani";
        description = "Slow-cooked black lentils simmered overnight in a rich tomato gravy with generous dollops of cream and hand-churned butter";
        priceRupees = 349.0;
        category = #Mains;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 6;
        name = "Shahi Paneer";
        description = "Soft cottage cheese in a regal cashew-tomato gravy, perfumed with saffron and finished with fresh cream";
        priceRupees = 399.0;
        category = #Mains;
        dietaryTags = [#Vegetarian, #GlutenFree, #ContainsNuts];
        available = true;
      },
      {
        id = 7;
        name = "Palak Paneer";
        description = "Fresh cottage cheese in a velvety spinach sauce tempered with garlic and cumin — a wholesome Punjabi classic";
        priceRupees = 379.0;
        category = #Mains;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 8;
        name = "Malai Kofta";
        description = "Delicate cottage cheese and potato dumplings in a silken cream and tomato gravy, subtly scented with cardamom";
        priceRupees = 429.0;
        category = #Mains;
        dietaryTags = [#Vegetarian];
        available = true;
      },
      {
        id = 9;
        name = "Kadai Paneer";
        description = "Paneer and capsicum tossed in a bold, freshly ground kadai masala of coriander, cumin, and dry red chillies";
        priceRupees = 389.0;
        category = #Mains;
        dietaryTags = [#Vegetarian, #GlutenFree, #Spicy];
        available = true;
      },
      // ── Sides ────────────────────────────────────────────────────────────
      {
        id = 10;
        name = "Garlic Naan";
        description = "Tandoor-blistered leavened flatbread brushed with roasted garlic butter and fresh coriander";
        priceRupees = 79.0;
        category = #Sides;
        dietaryTags = [#Vegetarian];
        available = true;
      },
      {
        id = 11;
        name = "Lachha Paratha";
        description = "Flaky whole-wheat flatbread with buttery layers, baked in the tandoor for a light, crisp finish";
        priceRupees = 89.0;
        category = #Sides;
        dietaryTags = [#Vegetarian];
        available = true;
      },
      {
        id = 12;
        name = "Tandoori Roti";
        description = "Soft whole-wheat bread baked fresh in the tandoor — simple, wholesome, and perfect with any curry";
        priceRupees = 49.0;
        category = #Sides;
        dietaryTags = [#Vegetarian, #Vegan];
        available = true;
      },
      {
        id = 13;
        name = "Jeera Rice";
        description = "Long-grain basmati rice tempered with cumin seeds and ghee — light, fragrant, and perfectly fluffy";
        priceRupees = 199.0;
        category = #Sides;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 14;
        name = "Veg Biryani";
        description = "Aromatic basmati layered with seasonal vegetables, caramelised onions, saffron, and whole spices — dum-cooked to perfection";
        priceRupees = 449.0;
        category = #Sides;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      // ── Desserts ─────────────────────────────────────────────────────────
      {
        id = 15;
        name = "Gulab Jamun";
        description = "Soft khoya dumplings soaked in rose and cardamom syrup, served warm with a dusting of silver leaf";
        priceRupees = 149.0;
        category = #Desserts;
        dietaryTags = [#Vegetarian];
        available = true;
      },
      {
        id = 16;
        name = "Rasmalai";
        description = "Delicate cottage cheese discs soaked in chilled saffron-cardamom milk, garnished with pistachios and rose petals";
        priceRupees = 199.0;
        category = #Desserts;
        dietaryTags = [#Vegetarian, #GlutenFree, #ContainsNuts];
        available = true;
      },
      {
        id = 17;
        name = "Kheer";
        description = "Slow-simmered rice pudding enriched with condensed milk, cardamom, and topped with candied almonds and saffron";
        priceRupees = 179.0;
        category = #Desserts;
        dietaryTags = [#Vegetarian, #GlutenFree, #ContainsNuts];
        available = true;
      },
      {
        id = 18;
        name = "Mango Kulfi";
        description = "House-made dense frozen dessert with Alphonso mango pulp, cardamom, and a sprinkle of toasted pistachios";
        priceRupees = 229.0;
        category = #Desserts;
        dietaryTags = [#Vegetarian, #GlutenFree, #ContainsNuts];
        available = true;
      },
      // ── Beverages ────────────────────────────────────────────────────────
      {
        id = 19;
        name = "Masala Chai";
        description = "House-blended Assam tea simmered with ginger, cinnamon, cardamom, and star anise — served in a handcrafted kulhad";
        priceRupees = 99.0;
        category = #Beverages;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 20;
        name = "Mango Lassi";
        description = "Alphonso mango pulp blended with thick dahi, a touch of cardamom, and topped with edible rose petals";
        priceRupees = 149.0;
        category = #Beverages;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 21;
        name = "Rose Sharbat";
        description = "Chilled traditional rose syrup with milk and basil seeds — a cooling Gujarati summer classic";
        priceRupees = 129.0;
        category = #Beverages;
        dietaryTags = [#Vegetarian, #GlutenFree];
        available = true;
      },
      {
        id = 22;
        name = "Fresh Lime Soda";
        description = "Freshly squeezed lime, your choice of sweet or salted or both, topped with chilled sparkling water";
        priceRupees = 109.0;
        category = #Beverages;
        dietaryTags = [#Vegan, #GlutenFree];
        available = true;
      },
    ];
    for (item in seed.vals()) {
      items.add(item);
    };
  };

  // ── Menu queries ──────────────────────────────────────────────────────────

  public func getMenuItems(items : List.List<Types.MenuItem>) : [Types.MenuItem] {
    items.toArray();
  };

  public func getMenuByCategory(
    items : List.List<Types.MenuItem>,
    category : Types.MenuCategory,
  ) : [Types.MenuItem] {
    items.filter(func(item) { item.category == category }).toArray();
  };

  // ── Confirmation code ─────────────────────────────────────────────────────

  /// Generates a deterministic 8-character uppercase alphanumeric code.
  /// Uses a simple hash mix of id, name length, and createdAt timestamp.
  public func generateConfirmationCode(id : Nat, guestName : Text, createdAt : Int) : Text {
    let chars : [Char] = [
      'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K',
      'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V',
      'W', 'X', 'Y', 'Z', '2', '3', '4', '5', '6', '7',
      '8', '9',
    ];
    let base : Nat = chars.size();
    // Mix seed from id, name length, and timestamp
    let tsNat : Nat = Int.abs(createdAt);
    let nameLen : Nat = guestName.size();
    var seed : Nat = (id * 2654435761 + nameLen * 374761393 + tsNat) % 4294967296;
    var result : Text = "";
    var i : Nat = 0;
    while (i < 8) {
      let idx = seed % base;
      result := result # Text.fromChar(chars[idx]);
      seed := (seed * 1664525 + 1013904223) % 4294967296;
      i += 1;
    };
    result;
  };

  // ── Operating hours validation ────────────────────────────────────────────

  /// Returns true if dayOfWeek (0=Sun…6=Sat) and "HH:MM" fall within valid
  /// operating hours: Tue–Sun (1–6), lunch 12:00–14:59, dinner 19:00–22:59.
  public func isWithinOperatingHours(dayOfWeek : Nat, timeStr : Text) : Bool {
    // Monday = 1, closed
    if (dayOfWeek == 1) return false;
    // Parse HH:MM
    let partsArr = timeStr.split(#char ':').toArray();
    if (partsArr.size() != 2) return false;
    let hOpt = Nat.fromText(partsArr[0]);
    let mOpt = Nat.fromText(partsArr[1]);
    switch (hOpt, mOpt) {
      case (?h, ?m) {
        let totalMins = h * 60 + m;
        // Lunch: 12:00 (720) – 15:00 (900) exclusive
        let inLunch = totalMins >= 720 and totalMins < 900;
        // Dinner: 19:00 (1140) – 23:00 (1380) exclusive
        let inDinner = totalMins >= 1140 and totalMins < 1380;
        inLunch or inDinner;
      };
      case _ { false };
    };
  };

  /// Parse "YYYY-MM-DD" → day-of-week (0=Sun, 1=Mon … 6=Sat) via Zeller's congruence.
  public func dayOfWeekFromDate(dateStr : Text) : ?Nat {
    let partsArr = dateStr.split(#char '-').toArray();
    if (partsArr.size() != 3) return null;
    let yOpt = Nat.fromText(partsArr[0]);
    let moOpt = Nat.fromText(partsArr[1]);
    let dOpt = Nat.fromText(partsArr[2]);
    switch (yOpt, moOpt, dOpt) {
      case (?y, ?mo, ?d) {
        // Zeller's congruence for Gregorian calendar
        // Adjust month: Jan=13, Feb=14 of previous year
        let yi : Int = y;
        let di : Int = d;
        let moi : Int = mo;
        let (month, year) : (Int, Int) = if (moi < 3) { (moi + 12, yi - 1) } else { (moi, yi) };
        let k = year % 100;
        let j = year / 100;
        let h = (di + (13 * (month + 1)) / 5 + k + k / 4 + j / 4 + 5 * j) % 7;
        // Zeller: 0=Sat,1=Sun,2=Mon,...,6=Fri → convert to 0=Sun,1=Mon,...,6=Sat
        let dow = (h + 6) % 7;
        ?dow.toNat();
      };
      case _ { null };
    };
  };

  // ── Reservation CRUD ─────────────────────────────────────────────────────

  public func createReservation(
    reservations : List.List<Types.Reservation>,
    byCode : Map.Map<Text, Nat>,
    nextId : Nat,
    req : Types.ReservationRequest,
    createdAt : Int,
  ) : Types.ReservationResult {
    // Validate party size
    if (req.partySize == 0) {
      return #Err("Party size must be at least 1");
    };
    if (req.partySize > 20) {
      return #Err("Party size cannot exceed 20 guests. Please call us for large groups.");
    };
    // Validate guest name
    if (req.guestName.size() == 0) {
      return #Err("Guest name is required");
    };
    // Validate date/time availability
    switch (dayOfWeekFromDate(req.reservationDate)) {
      case null {
        return #Err("Invalid date format. Please use YYYY-MM-DD");
      };
      case (?dow) {
        if (not isWithinOperatingHours(dow, req.reservationTime)) {
          return #Err("We are closed at that time. We are open Tuesday–Sunday: Lunch 12:00–15:00, Dinner 19:00–23:00");
        };
      };
    };
    let code = generateConfirmationCode(nextId, req.guestName, createdAt);
    let reservation : Types.Reservation = {
      id = nextId;
      confirmationCode = code;
      guestName = req.guestName;
      email = req.email;
      phone = req.phone;
      partySize = req.partySize;
      reservationDate = req.reservationDate;
      reservationTime = req.reservationTime;
      specialRequests = req.specialRequests;
      status = #Confirmed;
      createdAt = createdAt;
    };
    reservations.add(reservation);
    byCode.add(code, nextId);
    #Ok(reservation);
  };

  public func getReservationByCode(
    reservations : List.List<Types.Reservation>,
    byCode : Map.Map<Text, Nat>,
    code : Text,
  ) : ?Types.Reservation {
    switch (byCode.get(code)) {
      case null { null };
      case (?idx) {
        reservations.find(func(r) { r.id == idx });
      };
    };
  };

  public func cancelReservation(
    reservations : List.List<Types.Reservation>,
    byCode : Map.Map<Text, Nat>,
    code : Text,
  ) : Bool {
    switch (byCode.get(code)) {
      case null { false };
      case (?idx) {
        switch (reservations.findIndex(func(r) { r.id == idx and r.status != #Cancelled })) {
          case null { false };
          case (?i) {
            let r = reservations.at(i);
            reservations.put(i, { r with status = #Cancelled });
            true;
          };
        };
      };
    };
  };

  public func listAllReservations(reservations : List.List<Types.Reservation>) : [Types.Reservation] {
    reservations.toArray();
  };
};
