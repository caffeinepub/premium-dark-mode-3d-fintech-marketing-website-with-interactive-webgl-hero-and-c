import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Lead = {
    name : Text;
    email : Text;
    company : Text;
    message : Text;
  };

  let leads = List.empty<Lead>();
  let newsletterEmails = List.empty<Text>();

  public shared ({ caller }) func submitLead(name : Text, email : Text, company : Text, message : Text) : async () {
    let lead : Lead = {
      name;
      email;
      company;
      message;
    };
    leads.add(lead);
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async () {
    let existing = newsletterEmails.values().find(func(e) { e == email });
    switch (existing) {
      case (?_) { Runtime.trap("Email already subscribed") };
      case (null) {
        newsletterEmails.add(email);
      };
    };
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    leads.toArray();
  };

  public query ({ caller }) func getAllNewsletterEmails() : async [Text] {
    newsletterEmails.toArray();
  };
};
