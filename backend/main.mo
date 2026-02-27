import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Order "mo:core/Order";

actor {
  let feedbackStore = List.empty<(Text, Nat, Text, Int)>();
  let ratingStore = List.empty<Nat>();

  public shared ({ caller }) func addFeedback(name : Text, stars : Nat, message : Text) : async () {
    if (stars > 5 or stars < 1) {
      Runtime.trap("Invalid number of stars. ");
    };
    let currentTime = Time.now();
    feedbackStore.add((name, stars, message, currentTime));
    ratingStore.add(stars);
  };

  public query ({ caller }) func getStars() : async [Nat] {
    ratingStore.toArray();
  };

  func compareByTimestamp(a : (Text, Nat, Text, Int), b : (Text, Nat, Text, Int)) : Order.Order {
    Int.compare(a.3, b.3);
  };

  func deleteOldestFeedback() {
    if (feedbackStore.size() > 30) {
      ignore feedbackStore.removeLast();
    };
  };

  public query ({ caller }) func getAllFeedback() : async [(Text, Nat, Text, Int)] {
    let sorted = feedbackStore.toArray().sort(compareByTimestamp);
    let result = sorted.sliceToArray(0, Nat.min(sorted.size(), 30));
    deleteOldestFeedback();
    result;
  };

  public query ({ caller }) func getFeedbackCount() : async Nat {
    feedbackStore.size();
  };

  public query ({ caller }) func getAverageRating() : async Float {
    let totalFeedbacks = feedbackStore.size();
    if (totalFeedbacks == 0) {
      return 0.0;
    };

    var sumOfRatings = 0;
    for ((_, stars, _, _) in feedbackStore.values()) {
      sumOfRatings += stars;
    };

    sumOfRatings.toFloat() / totalFeedbacks.toFloat();
  };
};
