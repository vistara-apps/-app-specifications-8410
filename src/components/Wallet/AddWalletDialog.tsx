import React, { useState } from 'react';
import { Dialog, DialogHeader, DialogContent, DialogTitle } from '../ui/Dialog';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { Loader2 } from 'lucide-react';

interface AddWalletDialogProps {
  open: boolean;
  onClose: () => void;
}

export function AddWalletDialog({ open, onClose }: AddWalletDialogProps) {
  const [address, setAddress] = useState('');
  const [chain, setChain] = useState('ETH');
  const [error, setError] = useState('');
  const { addWallet, isLoading } = useApp();

  const chainOptions = [
    { value: 'ETH', label: 'Ethereum' },
    { value: 'BASE', label: 'Base' },
    { value: 'BSC', label: 'Binance Smart Chain' },
    { value: 'SOL', label: 'Solana' },
    { value: 'POLYGON', label: 'Polygon' },
  ];

  const validateAddress = (addr: string, selectedChain: string) => {
    if (!addr) return 'Address is required';
    
    if (selectedChain === 'SOL') {
      // Basic Solana address validation (base58, 32-44 chars)
      if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr)) {
        return 'Invalid Solana address format';
      }
    } else {
      // Basic Ethereum-based address validation
      if (!/^0x[a-fA-F0-9]{40}$/.test(addr)) {
        return 'Invalid address format (must be 0x... for EVM chains)';
      }
    }
    
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateAddress(address, chain);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    
    try {
      await addWallet(address, chain);
      setAddress('');
      setChain('ETH');
      onClose();
    } catch (err) {
      setError('Failed to add wallet. Please try again.');
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setAddress('');
      setChain('ETH');
      setError('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogHeader>
        <DialogTitle>Add New Wallet</DialogTitle>
      </DialogHeader>
      <DialogContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <p className="text-sm text-textMuted mb-4">
              Paste your wallet address to start tracking your portfolio across multiple chains.
            </p>
          </div>
          
          <Select
            label="Blockchain"
            options={chainOptions}
            value={chain}
            onChange={(e) => setChain(e.target.value)}
            disabled={isLoading}
          />
          
          <Input
            label="Wallet Address"
            placeholder={chain === 'SOL' ? 'Enter Solana address...' : 'Enter 0x address...'}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            error={error}
            disabled={isLoading}
          />
          
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              disabled={isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !address}
              className="flex-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Syncing...
                </>
              ) : (
                'Add Wallet'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}