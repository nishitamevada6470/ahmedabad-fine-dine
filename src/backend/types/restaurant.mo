module {
  // ── Menu ──────────────────────────────────────────────────────────────────

  public type MenuCategory = {
    #Appetizers;
    #Mains;
    #Sides;
    #Desserts;
    #Beverages;
  };

  public type DietaryTag = {
    #Vegetarian;
    #Vegan;
    #GlutenFree;
    #DairyFree;
    #Spicy;
    #ContainsNuts;
  };

  public type MenuItem = {
    id : Nat;
    name : Text;
    description : Text;
    priceRupees : Float;
    category : MenuCategory;
    dietaryTags : [DietaryTag];
    available : Bool;
  };

  // ── Reservations ─────────────────────────────────────────────────────────

  public type ReservationStatus = {
    #Pending;
    #Confirmed;
    #Cancelled;
  };

  public type Reservation = {
    id : Nat;
    confirmationCode : Text;
    guestName : Text;
    email : Text;
    phone : Text;
    partySize : Nat;
    reservationDate : Text;   // "YYYY-MM-DD"
    reservationTime : Text;   // "HH:MM"
    specialRequests : Text;
    status : ReservationStatus;
    createdAt : Int;
  };

  public type ReservationRequest = {
    guestName : Text;
    email : Text;
    phone : Text;
    partySize : Nat;
    reservationDate : Text;
    reservationTime : Text;
    specialRequests : Text;
  };

  public type ReservationResult = {
    #Ok : Reservation;
    #Err : Text;
  };

  // ── Operating hours ───────────────────────────────────────────────────────

  public type TimeSlot = {
    openHour : Nat;
    openMinute : Nat;
    closeHour : Nat;
    closeMinute : Nat;
  };
};
