export {};

/* TASK 1 */
enum Direction {
    Up,
    Down,
    Left,
    Right,
}

console.log(`1. ${Direction.Up} ${Direction.Down} ${Direction.Left} ${Direction.Right}`);

/* TASK 2 */
enum Priority {
    Low = 1,
    Medium,
    High,
}

enum HttpStatus {
    Ok = 200,
    NotFound = 404,
    ServerError = 500,
}

console.log(`2. ${Priority.Low} ${Priority.Medium} ${Priority.High} | ${HttpStatus.NotFound}`);

/* TASK 3 */
console.log(`3. ${Direction[2]}`);
console.log(`3. Saved value 3 means: ${Priority[3]}`);

/* TASK 4 */
function isUrgent(priority: Priority): boolean {
    return priority >= Priority.High;
}

console.log(`${isUrgent(Priority.Low)} ${isUrgent(Priority.High)}`);
//console.log(isUrgent('High'));

/* TASK 5 */
enum OrderStatus {
    Pending = 'PENDING',
    Shipped = 'SHIPPED',
    Delivered = 'DELIVERED',
}

let status: OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped;
console.log(status);
//status = "SHIPPED";

/* TASK 6 */
function getMessage(s: OrderStatus): string {
    switch (s) {
        case OrderStatus.Pending:
            return 'Your order is being prepared';
        case OrderStatus.Shipped:
            return 'Your order is on the way';
        case OrderStatus.Delivered:
            return 'Your order has arrived';
    }
}

console.log(getMessage(OrderStatus.Shipped));

/* TASK 7 */
console.log(Object.values(OrderStatus));
console.log(Object.keys(Direction));
console.log(Object.keys(Direction).filter((key) => isNaN(Number(key))));

/* TASK 8 */
function toOrderStatus(input: string): OrderStatus | undefined {
    switch (input) {
        case 'PENDING':
            return OrderStatus.Pending;
        case 'SHIPPED':
            return OrderStatus.Shipped;
        case 'DELIVERED':
            return OrderStatus.Delivered;
        default:
            return undefined;
    }
}

console.log(`${toOrderStatus('DELIVERED')} ${toOrderStatus('LOST')}`);

/* 
You would want to choose a numeric enum when you want to be able to easily reverse map the enum.
You would want to choose a string enum when you want to be able to turn some string data like a JSON input into the enum for internal logic
*/
