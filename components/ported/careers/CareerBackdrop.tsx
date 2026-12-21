import { Earth } from "./Earth";

/* the office a job's location belongs to; offshore jobs belong to none */
const cityOf = (location: string) =>
  /michigan|livonia/i.test(location) ? "Detroit"
  : /abu dhabi|uae/i.test(location) ? "Abu Dhabi/Dubai"
  : /hyderabad|india/i.test(location) ? "Hyderabad"
  : null;

/** Behind a job's title: the world, turned to where the job is. */
export function CareerBackdrop({ location }: { location: string }) {
  return (
    <div className="cbg">
      <Earth city={cityOf(location)} />
    </div>
  );
}
