import type { UpcomingBooking } from './data';
import { styles } from './data';

export default function UpcomingPanel({
    upcomingBookings,
}: {
    upcomingBookings: UpcomingBooking[];
}) {
    return (
        <section className={`p-5 ${styles.card}`}>
            <h2 className="text-[15px] font-semibold">Your Upcoming</h2>
            <div className="mt-4 space-y-3">
                {upcomingBookings.map((booking) => (
                    <div
                        key={booking.id}
                        className="rounded-xl bg-elevated p-4"
                    >
                        <p className="text-xs font-medium text-volt">
                            {booking.when}
                        </p>
                        <p className="mt-1.5 text-[15px] font-semibold">
                            {booking.title}
                        </p>
                        <p className="mt-0.5 text-sm text-ash">
                            {booking.coach}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
