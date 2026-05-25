type RowWithId = { id: number };
type Mapper<T> = (row: T) => Record<string, unknown>;

export function strapiCollection<T extends RowWithId>(
  rows: T[],
  mapper: Mapper<T>,
  pagination?: { start: number; limit: number; total: number }
) {
  return {
    data: rows.map((row) => ({
      id: row.id,
      attributes: mapper(row)
    })),
    ...(pagination
      ? {
          meta: {
            pagination: {
              start: pagination.start,
              limit: pagination.limit,
              total: pagination.total
            }
          }
        }
      : {})
  };
}

export function strapiSingle<T extends RowWithId>(row: T | undefined | null, mapper: Mapper<T>) {
  return {
    data: row
      ? {
          id: row.id,
          attributes: mapper(row)
        }
      : null
  };
}

export function media(url: string | null | undefined) {
  const cleanUrl = (url || "").trim();

  return {
    data: cleanUrl
      ? {
          id: 1,
          attributes: {
            url: cleanUrl,
            name: "",
            alternativeText: ""
          }
        }
      : null
  };
}

export function mediaArray(urls: Array<string | null | undefined>) {
  return {
    data: urls
      .map((url) => (url || "").trim())
      .filter(Boolean)
      .map((url, index) => ({
        id: index + 1,
        attributes: { url }
      }))
  };
}

export function brochure(url: string | null | undefined) {
  return mediaArray([url]);
}

export function relationTitle(id: number, title: string | null | undefined) {
  return {
    data: {
      id,
      attributes: {
        title: title || ""
      }
    }
  };
}
