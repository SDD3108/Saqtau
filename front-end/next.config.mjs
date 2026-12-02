import original from "./next.config.before-doctor.mjs";
import {withSaqtauDoctor} from "./saqtau-doctor.config.mjs";
export default withSaqtauDoctor(original);
