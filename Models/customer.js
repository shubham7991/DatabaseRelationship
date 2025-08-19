const mongoose=require("mongoose");
const{Schema}=mongoose;

main().then(()=>{
console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}
const orderSchema = new Schema({
     item:String,
     price:Number,
});

const customerSchema=new Schema({
    name:String,
    orders:[
        {
          type:Schema.Types.ObjectId,
          ref:"Order",
        }
    ]
});
customerSchema.pre("findOneAndDelete",async()=>{
    console.log("PRE MIDDLEWARE");
})

customerSchema.post("findOneAndDelete",async()=>{
    console.log("POST MIDDLEWARE");
})
const Order=mongoose.model("Order",orderSchema);
const Customer=mongoose.model("Customer",customerSchema);

const addCustomer= async()=>{
    let cust1=new Customer({
         name:"Shubham Shukla"
    });

    // let order1= await Order.findOne({item:"Chips"});
    // let order2= await Order.findOne({item:"Chole Bhature"});
    let order1 = await Order.findOne({ item: "Chips" });
if (!order1) {
  order1 = new Order({ item: "Chips", price: 10 });
  await order1.save();
}

let order2 = await Order.findOne({ item: "Chole Bhature" });
if (!order2) {
  order2 = new Order({ item: "Chole Bhature", price: 50 });
  await order2.save();
}


    cust1.orders.push(order1);
    cust1.orders.push(order2);

    let result=await cust1.save();
    console.log(result);
}

addCustomer();

// const addOrders= async()=>{
//    let res = await Order.insertMany([
//         {item:"samosa",price:18},
//         {item:"chips",price:10},
//         {item:"chocolate",price:30},
//     ]);
//     console.log(res);
// };
// addOrders();


const addCust=async()=>{
    let newCust=new Customer({
        name:"karan bhatia",
    });

    let newOrder=new Order({
        item:"burger",
        price:40,
    })

    newCust.orders.push(newOrder);

    await newOrder.save();
    await newCust.save();

    console.log("added new customer");
    
}

const delCust=async()=>{
    let data=await Customer.findByIdAndDelete('68a49c28156858be87e3a90f');
    console.log(data);
    
}

addCust();
delCust();

