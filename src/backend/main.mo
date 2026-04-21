import Types "types/restaurant";
import RestaurantMixin "mixins/restaurant-api";
import RestaurantLib "lib/restaurant";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  let menuItems = List.empty<Types.MenuItem>();
  let reservations = List.empty<Types.Reservation>();
  let reservationsByCode = Map.empty<Text, Nat>();
  let nextReservationId = { var val : Nat = 0 };

  // Seed menu on first deploy (idempotent — only runs if empty)
  if (menuItems.size() == 0) {
    RestaurantLib.seedMenuItems(menuItems);
  };

  include RestaurantMixin(menuItems, reservations, reservationsByCode, nextReservationId);
};
