import List "mo:core/List";
import Text "mo:core/Text";
import Order "mo:core/Order";

actor {
  type Registration = {
    name : Text;
    college : Text;
    phone : Text;
    event : Text;
    teamMembers : Text;
  };

  let registrations = List.empty<Registration>();

  module Registration {
    public func compare(r1 : Registration, r2 : Registration) : Order.Order {
      switch (Text.compare(r1.event, r2.event)) {
        case (#equal) { Text.compare(r1.name, r2.name) };
        case (order) { order };
      };
    };
  };

  public shared ({ caller }) func submitRegistration(name : Text, college : Text, phone : Text, event : Text, teamMembers : Text) : async Bool {
    let registration : Registration = {
      name;
      college;
      phone;
      event;
      teamMembers;
    };
    registrations.add(registration);
    true;
  };

  public query ({ caller }) func getAllRegistrations() : async [Registration] {
    registrations.toArray().sort();
  };
};
