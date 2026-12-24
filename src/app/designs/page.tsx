import DesignGallery from "@/components/DesignGallery";
import { designs } from "./data";
import styles from "./designs.module.css";

export default function Designs() {
  return (
    <div className={styles.designsPage}>
      <div className={`container section ${styles.header}`}>
        <h1 className="fade-in">Selected Designs</h1>
        <p className="fade-in delay-1">A collection of visual explorations, UI concepts, and component designs.</p>
      </div>

      <div className="container section">
        <DesignGallery designs={designs} />
      </div>
    </div>
  );
}
