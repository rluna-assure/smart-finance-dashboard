import React, { useState, useEffect } from 'react';
import { TransactionService } from '../../services/transactionService';
import { CategoryService } from '../../services/categoryService';
import type { Category, Subcategory } from '../../models/category.model';
import type { TransactionType, Currency } from '../../models/transaction.model';
import { Plus, Save, X } from 'lucide-react';

interface AddTransactionProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function AddTransaction({ onSuccess, onCancel }: AddTransactionProps) {
  const [amount, setAmount] = useState<string>('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<string>('');
  const [subcategory, setSubcategory] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [newSubcategoryName, setNewSubcategoryName] = useState('');
  const [showAddSub, setShowAddSub] = useState(false);

  useEffect(() => {
    const cats = CategoryService.getCategories();
    setCategories(cats);
    if (cats.length > 0) {
      setCategory(cats[0].name);
    }
  }, []);

  const selectedCategoryObj = categories.find(c => c.name === category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!category) {
      alert('Please select a category');
      return;
    }

    TransactionService.addTransaction({
      amount: Number(amount),
      type,
      category,
      subcategory,
      currency,
      date,
      note: note.trim() || undefined
    });

    onSuccess();
  };

  const handleAddSubcategory = () => {
    if (!newSubcategoryName.trim() || !selectedCategoryObj) return;
    
    const updatedCats = CategoryService.addSubcategory(selectedCategoryObj.id, newSubcategoryName.trim());
    setCategories(updatedCats);
    setSubcategory(newSubcategoryName.trim());
    setNewSubcategoryName('');
    setShowAddSub(false);
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Add Transaction</h2>
        <button onClick={onCancel} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Type</label>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value as TransactionType)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Currency</label>
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value as Currency)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="BOB">BOB</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Amount</label>
          <input 
            type="number" 
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            required
            style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '1.2rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Category</label>
            <select 
              value={category} 
              onChange={(e) => {
                setCategory(e.target.value);
                setSubcategory('');
              }}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
              Subcategory
              {!showAddSub && <Plus size={16} onClick={() => setShowAddSub(true)} style={{ cursor: 'pointer' }} />}
            </label>
            {showAddSub ? (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  value={newSubcategoryName}
                  onChange={(e) => setNewSubcategoryName(e.target.value)}
                  placeholder="New sub..."
                  style={{ flex: 1, padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                />
                <button type="button" onClick={handleAddSubcategory} style={{ padding: '0 1rem', borderRadius: '12px', background: 'var(--accent-color)', color: 'white', border: 'none' }}>Add</button>
              </div>
            ) : (
              <select 
                value={subcategory} 
                onChange={(e) => setSubcategory(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
              >
                <option value="">None</option>
                {selectedCategoryObj?.subcategories.map(sub => (
                  <option key={sub.id} value={sub.name}>{sub.name}</option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Date</label>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Note (Optional)</label>
          <textarea 
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note..."
            style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', minHeight: '100px', resize: 'vertical' }}
          />
        </div>

        <button 
          type="submit" 
          style={{ marginTop: '1rem', padding: '1rem', borderRadius: '12px', background: 'var(--accent-color)', color: 'white', border: 'none', fontWeight: '600', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
        >
          <Save size={20} />
          Save Transaction
        </button>
      </form>
    </div>
  );
}
