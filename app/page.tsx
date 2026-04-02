"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Calendar from "react-calendar";
type UserType = { firstname: string; lastname: string; profilePicture: string | null; email: string; };

const Page = () => {
    const [selected, setSelected] = useState<Date | null>(null);
    const [user, SetUser] = useState<UserType | null>(null);
    const { push } = useRouter();

    useEffect(() => {
        if (user === null) {
            push("./frontpage");
        }
    }, []);

    const handleDateClick = (date: Date) => {
        setSelected(date);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 md:p-8">
            <div className="max-w-7xl mx-auto mb-8">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">School Calendar</h1>
                <p className="text-gray-600">Track important dates and events</p>
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-lg p-6 backdrop-blur-sm bg-opacity-95 border border-blue-100">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Calendar</h2>
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4">
                            <Calendar onClickDay={handleDateClick} value={selected} className="w-full rounded-lg border-0" />
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                        <h3 className="text-xl font-bold mb-4">Selected Date</h3>
                        <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                            <p className="text-lg font-semibold">{selected ? selected.toDateString() : "No date selected"}</p>
                        </div>
                        <button className="mt-6 w-full bg-white text-purple-600 font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 hover:shadow-lg">View Events</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;