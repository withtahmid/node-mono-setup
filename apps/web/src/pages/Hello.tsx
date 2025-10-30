import { observer } from "mobx-react-lite";
import { trpc } from "../trpc";

const Hello = observer(() => {
    const { data } = trpc.hello.useQuery();

    return <p>{data}</p>;
});
export default Hello;
