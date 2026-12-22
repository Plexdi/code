import type { Room } from "@/data/rooms";

type AvailableRoomsProps = {
  rooms: Room[];
  chosenRoomId: number | null;
  onChoose: (roomId: number) => void;
};

export function AvailableRooms({
  rooms,
  chosenRoomId,
  onChoose,
}: AvailableRoomsProps) {
  if (rooms.length === 0) {
    return (
      <p>
        No rooms are free for that time and group size. Try a different time,
        a shorter booking or another day.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {rooms.map((room) => {
        const isChosen = room.id === chosenRoomId;
        return (
          <li
            key={room.id}
            className={`flex items-center justify-between gap-4 rounded border px-4 py-3 ${
              isChosen ? "border-blue-700 ring-2 ring-blue-700" : "border-gray-400"
            }`}
          >
            <div>
              <p className="font-medium">{room.name}</p>
              <p className="text-sm">{room.building}</p>
              <p className="text-sm">
                Fits {room.capacity} · Open {room.openTime}–{room.closeTime}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChoose(room.id)}
              aria-pressed={isChosen}
              className={`shrink-0 cursor-pointer rounded border px-3 py-1 font-medium ${
                isChosen
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white dark:border-blue-400 dark:text-blue-400"
              }`}
            >
              {isChosen ? "Chosen" : "Choose"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
