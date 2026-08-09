const Item = require("../models/items");
const Order = require("../models/order");

exports.getHomePage = (req, res, next) => {
  res.render("shop/home", { title: "Vibes" });
};

exports.getMenuPage = (req, res, next) => {
  Item.find()
    .then((items) => {
      res.render("shop/menu", {
        title: "Menu | Vibes",
        items: items,
        isAuthenticated: req.session.isLoggedIn,
        //cartCount:cartUniqueItems,
      });
    })
    .catch((err) => console.log(err));
};


exports.getItem = (req, res, next) => {
  const itemId = req.params.itemId;
  Item.findById(itemId)
    .then((item) => {
      res.render("shop/item-detail", {
        title: `${item.title} - Vibes Restaurant`,
        item: item,
        isAuthenticated: req.session.isLoggedIn,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.getCart=(req,res,next)=>{
  req.user
  .populate('cart.items.productId')
  .then(user=>{
    const items=user.cart.items;
    res.render('shop/cart', {
              title: 'Your Cart - Vibes Restaurant',
              cartItems: items,
              totalItems: 0,
              subtotal: '0.00',
              totalPrice: '0.00',
              isAuthenticated: req.session.isLoggedIn,
          });
  })
}

exports.postCart=(req,res,next)=>{
  const itemId=req.body.itemId;
  Item.findById(itemId)
  .then(item=>{
    return  req.user.addToCart(item);
  })
  .then(result=>{
    console.log(result);
   res.sendStatus(200);
  })
}

exports.getCartCount = (req, res, next) => {
  if (!req.user || !req.user.cart) {
        return res.json({ count: 0 });
    }
  const count =  req.user.cart.items.length;
  res.json({ count });
};

exports.postCartIncrease = (req, res, next) => {
  const itemId = req.body.itemId;

  req.user
    .addToCart({ _id: itemId })
    .then(user => {
      return user.populate('cart.items.productId');
    })
    .then(user => {
      const updatedItem = user.cart.items.find(item =>
        item.productId._id.toString() === itemId
      );

      res.json({
        quantity: updatedItem.quantity,
        itemTotalPrice:
          updatedItem.quantity * updatedItem.productId.price
      });
    })
    .catch(err => {
      console.log(err);
    });
};

exports.postCartDecrease=(req,res,next)=>{
  const itemId=req.body.itemId;

  req.user
  .decreaseFromCart(itemId)
  .then(user=>{
    return user.populate('cart.items.productId');
  })
  .then(user=>{
    const updatedItem=user.cart.items.find(item=>
      item.productId._id.toString()===itemId
    );
    res.json({
      quantity:updatedItem? updatedItem.quantity:0,
      itemTotalPrice:updatedItem?updatedItem.quantity*updatedItem.productId.price:0
    })
  })
  .catch(err=>console.log(err));
}

exports.postClearCart=(req,res,next)=>{
   req.user.clearCart();
  return res.redirect("/menu");

}

exports.postCartDeleteItem=(req,res,next)=>{
  const itemId=req.body.itemId;
   req.user
  .removeFromCart(itemId)
  .then(result=>{
    res.redirect("/cart");
  })
  .catch(err=>console.log(err));
}

exports.getOrders = (req, res, next) => {
  Order.find({ "user.userId": req.user._id })
    .then((orders) => {
      res.render("shop/orders", {
        title: "Your Orders",
        orders: orders,
        isAuthenticated:req.session.isLoggedIn
        
      });
    })
    .catch((err) => console.log(err));
};



exports.postOrder = (req, res, next) => {
  req.user
  .populate("cart.items.productId")
  .then((user) => {
    console.log(user.cart.items);
    const items = user.cart.items.map((i) => {
      return { quantity: i.quantity, item: { ...i.productId._doc } };
    });
    const order = new Order({
      user: {
        name:req.user.name,
        userId: req.user,
      },
      items: items,
    });
    order
      .save()
      .then((resullt) => {
        return req.user.clearCart();
      })
      .then(() => {
        res.redirect("/orders");
      })
      .catch((err) => console.log(err));
  });
};

exports.getCheckout=(req,res,next)=>{
   req.user
  .populate('cart.items.productId')
  .then(user=>{
    const items=user.cart.items;
    
    let subtotal=0;
    items.forEach(item=>{
      subtotal+=item.productId.price*item.quantity;
    })
    const delivery=5.00;
    const totlaPrice=subtotal+delivery;

    res.render('shop/checkout',{
      title:'Checkout - Vibes Restaurant',
      cartItems:items,
      user: req.user,
      subtotal:subtotal.toFixed(2),
      totlaPrice:totlaPrice.toFixed(2),
      isAuthenticated: req.session.isLoggedIn,
    })
  })
  .catch(err=>{
    console.log(err);
  })
  
}