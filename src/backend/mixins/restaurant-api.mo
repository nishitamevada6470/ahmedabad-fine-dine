import Types "../types/restaurant";
import RestaurantLib "../lib/restaurant";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  menuItems : List.List<Types.MenuItem>,
  reservations : List.List<Types.Reservation>,
  reservationsByCode : Map.Map<Text, Nat>,
  nextReservationId : { var val : Nat },
) {

  // ── Menu ──────────────────────────────────────────────────────────────────

  public query func getMenu() : async [Types.MenuItem] {
    RestaurantLib.getMenuItems(menuItems);
  };

  public query func getMenuByCategory(category : Types.MenuCategory) : async [Types.MenuItem] {
    RestaurantLib.getMenuByCategory(menuItems, category);
  };

  // ── Reservations ─────────────────────────────────────────────────────────

  public shared func makeReservation(req : Types.ReservationRequest) : async Types.ReservationResult {
    let result = RestaurantLib.createReservation(
      reservations,
      reservationsByCode,
      nextReservationId.val,
      req,
      Time.now(),
    );
    switch (result) {
      case (#Ok(_)) { nextReservationId.val += 1 };
      case (#Err(_)) {};
    };
    result;
  };

  public query func getReservationByCode(code : Text) : async ?Types.Reservation {
    RestaurantLib.getReservationByCode(reservations, reservationsByCode, code);
  };

  public shared func cancelReservation(code : Text) : async Bool {
    RestaurantLib.cancelReservation(reservations, reservationsByCode, code);
  };

  public query func listAllReservations() : async [Types.Reservation] {
    RestaurantLib.listAllReservations(reservations);
  };

  // ── Operating hours ───────────────────────────────────────────────────────

  public query func isDateTimeAvailable(date : Text, time : Text) : async Bool {
    switch (RestaurantLib.dayOfWeekFromDate(date)) {
      case null { false };
      case (?dow) {
        RestaurantLib.isWithinOperatingHours(dow, time);
      };
    };
  };
};
