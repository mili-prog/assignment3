
function SearchFilter({
  search,
  setSearch,
  department,
  setDepartment,
  departments
}) {
  return (
    <div className="search-filter">

      <input
        type="text"
        placeholder="Search by Name or Employee ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="">All Departments</option>

        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

    </div>
  );
}

export default SearchFilter;
