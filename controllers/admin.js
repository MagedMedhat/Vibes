const Item = require("../models/items");
const Order = require("../models/order");
const User = require("../models/user");
exports.getAdditem = (req, res, next) => {
  res.render("admin/edit-item", {
    title: "Admin | Add item",
    isAuthenticated: req.session.isLoggedIn,
  });
};

exports.postAddItem = (req, res, next) => {
  const title = req.body.title;
  const imageUrl = req.body.imageUrl;
  const price = req.body.price;
  const description = req.body.description;
  const category = req.body.category;
  console.log("data recieved");
  const item = new Item({
    title: title,
    price: price,
    description: description,
    imageUrl: imageUrl,
    category: category,
    userId: req.user._id,
  });
  item
    .save()
    .then((result) => {
      console.log("Created Item");
      res.redirect("/admin/manage-items");
    })
    .catch((err) => {
      console.log(err);
      return res.redirect("/admin/manage-items");
    });
};

exports.getItems = (req, res, next) => {
  Item.find()
    .then((items) => {
      const categoriesCount = new Set(items.map((item) => item.category)).size;
      res.render("admin/manage-items", {
        title: "Manage Items - Admin",
        items: items,
        categoriesCount: categoriesCount,
        isAuthenticated: req.session.isLoggedIn,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.getEditItem = (req, res, next) => {
  const editMode = req.query.edit;
  if (!editMode) {
    return res.redirect("/");
  }
  const itemId = req.params.itemId;
  Item.findById(itemId)
    .then((item) => {
      if (!item) {
        return res.redirect("/");
      }
      res.render("admin/edit-item", {
        title: "Edit Item",
        editing: editMode,
        item: item,
        isAuthenticated: req.session.isLoggedIn,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.postEditItem = (req, res, next) => {
  const itemId = req.body.itemId;
  const updatedTitle = req.body.title;
  const updatePrice = req.body.price;
  const updateImageUrl = req.body.imageUrl;
  const updatedDesc = req.body.description;
  const updatedCategory = req.body.category;

  Item.findById(itemId).then((item) => {
    item.title = updatedTitle;
    item.price = updatePrice;
    item.description = updatedDesc;
    item.imageUrl = updateImageUrl;
    item.category = updatedCategory;
    return item
      .save()
      .then((result) => {
        console.log("Updated Item");
        res.redirect("/admin/manage-items");
      })
      .catch((err) => {
        console.log(err);
      });
  });
};

exports.postDeleteItem = (req, res, next) => {
  const itemId = req.body.itemId;

  User.updateMany(
    { "cart.items.productId": itemId },
    { $pull: { "cart.items": { productId: itemId } } }
  )
    .then(() => {
      return Item.findByIdAndDelete(itemId);
    })
    .then(() => {
      console.log("Item removed from carts and deleted");
      res.redirect("/admin/manage-items");
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.getAllOrders = (req, res, next) => {
  Order.find()
    .then((orders) => {
      res.render("shop/orders", {
        title: "Your Orders",
        orders: orders,
        isAuthenticated: req.session.isLoggedIn,
      });
    })
    .catch((err) => console.log(err));
};
