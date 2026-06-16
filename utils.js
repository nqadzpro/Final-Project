function calculateReferralPoints(customerId, allCustomers) {
    const customer = allCustomers.find (c => c.id === customerId);
    if (!customer || customer.referredBy === null) {
        return 0;
    }
    return (
        10+
        calculateReferralPoints(customer.referredBy, allCustomers)
    );
}
function calculateRevenueByType () {
    const revenue = {
        Standard: 0,
        VIP: 0,
        Deluxe: 0
    };
    bookingSystem.bookingHistory.forEach(booking => {
        const room = 
            mockRooms 
                .flat()
                .find(r => r.id === booking.roomId);
        if(room) {
            revenue[room.type] += booking.price;
        }
    });
    return revenue;
}
function getHighValueBookings() {
    return bookingSystem.bookingHistory.filter(
        booking => booking.price > 2000000
    );
}
function calculateTotalRevenue() {
    return bookingSystem.bookingHistory.reduce(
        (total, booking) => total + booking.price, 0);}
function getCustomerNames() {
    return bookingSystem.bookingHistory.map(
        booking => booking.customerName
    );
}
function suggestAdjacentRooms(quantity) {
    for (const floor of mockRooms) {
        if (quantity > floor.length) {
            continue;
        }
        for (let i=0; i<=floor.length - quantity; i++) {
            const group = floor.slice(i, i + quantity);
            const available = group.every(room => !room.isBooked);
            if (available) {
                return group;
            }
        }
    }
    return null;
}
function saveData() {
    localStorage.setItem(
        "bookingHistory",
        JSON.stringify(
            bookingSystem.bookingHistory
        )
    );
    localStorage.setItem(
        "rooms",
        JSON.stringify(mockRooms)
    );
}
function loadData() {
    const saveBookings = localStorage.getItem("bookingHistory");
    const savedRooms = localStorage.getItem("rooms"); 
    if(savedRooms) {
        const rawRooms = JSON.parse(savedRooms);
        const restoredRooms = 
            rawRooms.map(floor => 
                floor.map(roomData => 
                    new Room(
                        roomData.id,
                        roomData.type,
                        roomData.floor,
                        roomData.basePrice
                    )
                )
            );
        mockRooms = restoredRooms;
    }
    if (saveBookings) {
        const bookings = JSON.parse(saveBookings);
        bookings.forEach(booking => {
            const room = mockRooms
                .flat()
                .find(r => r.id === booking.roomId);
            if (room) {
                room.book();
            }
            bookingSystem.addBookingHistory(booking);
        });
    }
}