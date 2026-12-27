import arm from "../../assets/img/robotic-arm.png";
import gripper from "../../assets/img/gripper.jpg";
import simulator from "../../assets/img/kinematics-simulator.jpg";
import game from "../../assets/img/speed-contest.jpg";
import basketball from "../../assets/img/basketball-form.jpg";

export const otherProjects = [
  {
    src: arm,
    title: "Robotic arm design",
    details: "Fusion 360",
    alt: "CAD model of an articulated robotic arm with a gripper on a round base",
  },
  {
    src: gripper,
    title: "Gripper mechanism design",
    details: "Fusion 360",
    alt: "Two green gripper jaws driven by a pair of yellow gears and connecting rods",
  },
  {
    src: simulator,
    title: "Denavit–Hartenberg kinematics simulator",
    details: "Python",
    alt: "Interactive plot of a robot’s reach with sliders for joint and target positions",
  },
  {
    src: game,
    title: "6–7 speed contest game",
    details: "Python and OpenCV",
    alt: "The game tracks both hands relative to colored lines and counts repetitions",
  },
  {
    src: basketball,
    title: "Basketball shooting form assistant",
    details: "Python and OpenCV",
    alt: "Pose tracking shows the player’s elbow and shoulder angles during a shot",
  },
];
