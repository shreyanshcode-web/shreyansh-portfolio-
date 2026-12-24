import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./style.module.scss";
import { opacity } from "../../anim";

interface IndexProps {
  src: string;
  isActive: boolean;
}

const Index: React.FC<IndexProps> = ({ src, isActive }) => {
  return (
    <motion.div
      variants={opacity}
      initial="initial"
      animate={isActive ? "open" : "closed"}
      className={styles.imageContainer}
    >
      <Image
        src={src}
        width={640}
        height={400}
        className="my-20 w-full aspect-[16/10] rounded-xl object-cover object-top border border-border shadow-2xl"
        alt="Navigation preview"
      />
    </motion.div>
  );
};

export default Index;
