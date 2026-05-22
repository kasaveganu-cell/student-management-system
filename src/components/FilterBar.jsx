function FilterBar({
  search,
  setSearch,
  courseFilter,
  setCourseFilter,
  statusFilter,
  setStatusFilter,
}) {
  return (
    <div className="row mb-3">

      <div className="col-md-4">
        <input
          type="text"
          placeholder="Search by name/email"
          className="form-control"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={courseFilter}
          onChange={(e) =>
            setCourseFilter(e.target.value)
          }
        >
          <option value="">All Courses</option>
          <option>HTML</option>
          <option>CSS</option>
          <option>JS</option>
          <option>React</option>
        </select>
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
        >
          <option value="">All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

    </div>
  );
}

export default FilterBar;