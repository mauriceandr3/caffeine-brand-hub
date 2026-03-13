import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  public type Category = {
    #logo;
    #colors;
    #typography;
    #templates;
    #inspiration;
    #general;
  };

  public type Asset = {
    id : Text;
    name : Text;
    category : Category;
    mimeType : Text;
    blob : Storage.ExternalBlob;
    timestamp : Time.Time;
    uploader : Principal;
  };

  public type UserProfile = {
    name : Text;
  };

  let assetListMap = Map.empty<Text, Asset>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Integrate authorization system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Asset management functions
  public shared ({ caller }) func uploadAsset(name : Text, category : Category, mimeType : Text, blob : Storage.ExternalBlob) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can upload assets");
    };

    let id = name.concat("_").concat(Time.now().toText());
    let asset : Asset = {
      id;
      name;
      category;
      mimeType;
      blob;
      timestamp = Time.now();
      uploader = caller;
    };

    assetListMap.add(id, asset);
    id;
  };

  public query func getAllAssets() : async [Asset] {
    assetListMap.values().toArray();
  };

  public query func getAssetsByCategory(category : Category) : async [Asset] {
    let filteredAssets = assetListMap.filter(
      func(_id, asset) {
        asset.category == category;
      }
    );
    filteredAssets.values().toArray();
  };

  public query func getAssetById(id : Text) : async ?Asset {
    assetListMap.get(id);
  };

  public shared ({ caller }) func deleteAsset(id : Text) : async () {
    let asset = switch (assetListMap.get(id)) {
      case (null) { Runtime.trap("Asset not found") };
      case (?asset) { asset };
    };

    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    let isUploader = caller == asset.uploader;

    if (not (isAdmin or isUploader)) {
      Runtime.trap("Unauthorized: Only uploader or admin can delete assets");
    };

    assetListMap.remove(id);
  };
};
