// import { useState } from "react";

 function Filters({ onFilterChange }) {
//   const [open, setOpen] = useState(null);

//   const toggle = (name) => {
//     setOpen(open === name ? null : name);
//   };

  // const Section = ({ title, items, type }) => (
  //   <div className="filter-section">
  //     <div className="filter-header" onClick={() => toggle(title)}>
  //       <strong>{title}</strong>
  //       <span>{open === title ? "-" : "+"}</span>
  //     </div>

  //     {open === title && (
  //       <div className="filter-options">
  //         {items.map((item) => (
  //           <label key={item}>
  //             <input
  //               type="checkbox"
  //               onChange={() => onFilterChange(type, item)}
  //             />{" "}
  //             {item}
  //           </label>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );

  return (
    // <aside className="filters">
    //   <Section title="IDEAL FOR" items={["Men", "Women", "Kids"]} type="category" />
    //   <Section title="FABRIC" items={["Cotton", "Silk"]} type="fabric" />
    // </aside>
    <aside class="filter-sidebar">
    {/* <div class='side-bar'> */}
    <div class="filter-item customizable">
        <label class="checkbox-container">
            <input type="checkbox"></input>
            <span class="checkmark"></span>
            CUSTOMIZABLE
        </label>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>IDEAL FOR</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>OCCASION</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>WORK</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>FABRIC</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>SEGMENT</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>SUITABLE FOR</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>RAW MATERIALS</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>

    <div class="filter-group">
        <div class="filter-header">
            <div>
                <h3>PATTERN</h3>
                <p>All</p>
            </div>
            <i class="fa-solid fa-chevron-down"></i>
        </div>
    </div>
    {/* </div> */}
</aside>
  );
}

export default Filters;
