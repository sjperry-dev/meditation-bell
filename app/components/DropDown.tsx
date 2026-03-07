'use client';
import useState from 'react'

type DropDownProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function DropDown({value, onChange}: DropDownProps) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="5">5</option>
      <option value="10">10</option>
      <option value="15">15</option>
      <option value="20">20</option>
      <option value="25">25</option>
      <option value="30">30</option>
    </select>
  );
}
