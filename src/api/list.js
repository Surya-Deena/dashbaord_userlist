import { getAPI } from "./action";

const fetchUsers = () => getAPI('/users');

export { fetchUsers };
