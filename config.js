// Trip settings + Firebase connection (the database is shared with the June page;
// houses are kept apart by the trip id).
window.TRIP = {
  id: "mar2027",
  title: "Weekend 26–28 March 2027",
  checkIn: "2027-03-26",
  checkOut: "2027-03-28",
  guests: 7,
  cycling: false,
  nearby: false,
  firebaseConfig: {
    databaseURL: "https://bsbvelovacances-default-rtdb.europe-west1.firebasedatabase.app",
  },
};
