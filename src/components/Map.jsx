import React from "react";
import Categories from "./Categories";
import data from "../constants/Data-1";

const Map = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 p-6">
      {data.map((item) => (
        <Categories key={item.id} {...item} />
      ))}
    </div>
  );
};

export default Map;
